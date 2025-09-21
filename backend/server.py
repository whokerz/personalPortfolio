from fastapi import FastAPI, APIRouter, HTTPException, Request
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr, validator
from typing import List, Optional
import uuid
from datetime import datetime, timedelta
import re
import smtplib
from email.mime.text import MimeText
from email.mime.multipart import MimeMultipart

# Configure logging first
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

# Contact Form Models
class ContactMessageCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    message: str = Field(..., min_length=10, max_length=1000)
    
    @validator('name')
    def validate_name(cls, v):
        # Remove any HTML tags and extra whitespace
        clean_name = re.sub(r'<[^>]*>', '', v).strip()
        if not clean_name:
            raise ValueError('Name cannot be empty')
        return clean_name
    
    @validator('message')
    def validate_message(cls, v):
        # Remove any HTML tags and extra whitespace
        clean_message = re.sub(r'<[^>]*>', '', v).strip()
        if not clean_message:
            raise ValueError('Message cannot be empty')
        return clean_message

class ContactMessage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    message: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    status: str = Field(default="new")
    ip_address: Optional[str] = None
    user_agent: Optional[str] = None

class ContactResponse(BaseModel):
    success: bool
    message: str
    id: Optional[str] = None

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.dict()
    status_obj = StatusCheck(**status_dict)
    _ = await db.status_checks.insert_one(status_obj.dict())
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find().to_list(1000)
    return [StatusCheck(**status_check) for status_check in status_checks]

# Rate limiting storage (in production, use Redis)
rate_limit_storage = {}

def check_rate_limit(ip_address: str, max_requests: int = 5, window_hours: int = 1) -> bool:
    """Check if IP address has exceeded rate limit"""
    now = datetime.utcnow()
    window_start = now - timedelta(hours=window_hours)
    
    if ip_address not in rate_limit_storage:
        rate_limit_storage[ip_address] = []
    
    # Remove old requests outside the window
    rate_limit_storage[ip_address] = [
        timestamp for timestamp in rate_limit_storage[ip_address] 
        if timestamp > window_start
    ]
    
    # Check if under limit
    if len(rate_limit_storage[ip_address]) >= max_requests:
        return False
    
    # Add current request
    rate_limit_storage[ip_address].append(now)
    return True

async def send_notification_email(contact_data: ContactMessageCreate, message_id: str):
    """Send email notification to Kerry when a new contact message is received"""
    try:
        # Email content
        subject = f"New Contact Form Submission - {contact_data.name}"
        body = f"""
        New contact form submission received:
        
        Name: {contact_data.name}
        Email: {contact_data.email}
        Message: {contact_data.message}
        
        Message ID: {message_id}
        Timestamp: {datetime.utcnow().strftime('%Y-%m-%d %H:%M:%S')} UTC
        
        Please respond to {contact_data.email} directly.
        """
        
        # For now, just log the email content since we don't have SMTP configured
        logger.info(f"Email notification for new contact message:")
        logger.info(f"To: kerry@noldor.co.za")
        logger.info(f"Subject: {subject}")
        logger.info(f"Body: {body}")
        
        # TODO: Configure SMTP settings and uncomment below to actually send emails
        # smtp_server = "your-smtp-server.com"
        # smtp_port = 587
        # smtp_username = "your-username"
        # smtp_password = "your-password"
        
        # msg = MimeMultipart()
        # msg['From'] = smtp_username
        # msg['To'] = "kerry@noldor.co.za"
        # msg['Subject'] = subject
        # msg.attach(MimeText(body, 'plain'))
        
        # server = smtplib.SMTP(smtp_server, smtp_port)
        # server.starttls()
        # server.login(smtp_username, smtp_password)
        # text = msg.as_string()
        # server.sendmail(smtp_username, "kerry@noldor.co.za", text)
        # server.quit()
        
        return True
    except Exception as e:
        logger.error(f"Failed to send notification email: {str(e)}")
        return False

@api_router.post("/contact", response_model=ContactResponse)
async def submit_contact_form(contact_data: ContactMessageCreate, request: Request):
    try:
        # Get client IP address
        client_ip = request.client.host
        
        # Check rate limit
        if not check_rate_limit(client_ip):
            raise HTTPException(
                status_code=429, 
                detail="Too many requests. Please try again later."
            )
        
        # Create contact message
        contact_dict = contact_data.dict()
        contact_obj = ContactMessage(
            **contact_dict,
            ip_address=client_ip,
            user_agent=request.headers.get("user-agent", "")
        )
        
        # Save to database
        result = await db.contact_messages.insert_one(contact_obj.dict())
        
        if result.inserted_id:
            logger.info(f"New contact message from {contact_data.email} saved with ID: {contact_obj.id}")
            
            # Send notification email to Kerry
            await send_notification_email(contact_data, contact_obj.id)
            
            return ContactResponse(
                success=True,
                message="Message sent successfully! I'll get back to you soon.",
                id=contact_obj.id
            )
        else:
            raise HTTPException(status_code=500, detail="Failed to save message")
            
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error saving contact message: {str(e)}")
        raise HTTPException(
            status_code=500, 
            detail="Internal server error. Please try again or contact directly."
        )

@api_router.get("/contact", response_model=List[ContactMessage])
async def get_contact_messages():
    """Get all contact messages (for admin use)"""
    try:
        messages = await db.contact_messages.find().sort("timestamp", -1).to_list(100)
        return [ContactMessage(**message) for message in messages]
    except Exception as e:
        logger.error(f"Error fetching contact messages: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch messages")

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
