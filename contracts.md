# Portfolio Website API Contracts

## Overview
Backend implementation for Kerry Leigh du Plessis's portfolio website to make the contact form functional and handle form submissions.

## API Endpoints Required

### 1. Contact Form Submission
**Endpoint:** `POST /api/contact`
**Purpose:** Handle contact form submissions from the portfolio website

**Request Body:**
```json
{
  "name": "string (required)",
  "email": "string (required, valid email)",
  "message": "string (required)"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Message sent successfully",
  "id": "unique_message_id"
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "Error message",
  "details": "Detailed error information"
}
```

## Database Schema

### Contact Messages Collection: `contact_messages`
```json
{
  "_id": "ObjectId",
  "name": "string",
  "email": "string", 
  "message": "string",
  "timestamp": "Date",
  "status": "string (new/read/replied)",
  "ip_address": "string (optional)",
  "user_agent": "string (optional)"
}
```

## Frontend Integration

### Current Mock Implementation
- Contact form in `ContactSection.jsx` currently shows toast notification
- Form data is stored in local state but not persisted

### Integration Changes Required
1. **Remove mock form submission** in `ContactSection.jsx`
2. **Add actual API call** to POST `/api/contact`
3. **Handle loading states** during form submission
4. **Handle success/error responses** with appropriate toast messages
5. **Reset form** after successful submission

### API Integration Code
```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  setIsLoading(true);
  
  try {
    const response = await axios.post(`${API}/contact`, formData);
    if (response.data.success) {
      toast({
        title: "Message Sent! 🎉",
        description: "Thanks for reaching out! I'll get back to you soon.",
      });
      setFormData({ name: '', email: '', message: '' });
    }
  } catch (error) {
    toast({
      title: "Error sending message",
      description: "Please try again or contact directly via email/WhatsApp.",
      variant: "destructive"
    });
  } finally {
    setIsLoading(false);
  }
};
```

## Validation Requirements
- **Name:** Required, min 2 characters, max 100 characters
- **Email:** Required, valid email format
- **Message:** Required, min 10 characters, max 1000 characters
- **Rate limiting:** Maximum 5 submissions per IP per hour
- **Sanitization:** Clean HTML/script tags from all inputs

## Additional Features (Optional)
1. **Email notifications:** Send email to Kerry when new message received
2. **Admin dashboard:** View/manage contact messages
3. **Auto-reply:** Send confirmation email to sender
4. **Message categorization:** Business inquiry, collaboration, etc.

## Implementation Steps
1. Create Pydantic models for request/response
2. Create MongoDB collection and indexes
3. Implement validation and sanitization
4. Create API endpoint with error handling
5. Add rate limiting middleware
6. Update frontend to use real API
7. Test complete flow

## Security Considerations
- Input validation and sanitization
- Rate limiting to prevent spam
- CORS properly configured
- No sensitive data in responses
- Log suspicious activity