#!/usr/bin/env python3
"""
Backend API Testing Suite for Kerry's Portfolio Website
Tests all backend endpoints including contact form, status checks, and database integration.
"""

import requests
import json
import time
import sys
from datetime import datetime
from typing import Dict, Any, List

# Backend URL from frontend environment
BACKEND_URL = "https://pastel-profile.preview.emergentagent.com/api"

class BackendTester:
    def __init__(self):
        self.session = requests.Session()
        self.test_results = []
        self.failed_tests = []
        
    def log_test(self, test_name: str, success: bool, details: str = ""):
        """Log test results"""
        result = {
            "test": test_name,
            "success": success,
            "details": details,
            "timestamp": datetime.now().isoformat()
        }
        self.test_results.append(result)
        if not success:
            self.failed_tests.append(result)
        
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} {test_name}")
        if details:
            print(f"    Details: {details}")
    
    def test_root_endpoint(self):
        """Test GET /api/ endpoint"""
        try:
            response = self.session.get(f"{BACKEND_URL}/")
            if response.status_code == 200:
                data = response.json()
                if data.get("message") == "Hello World":
                    self.log_test("Root endpoint GET /api/", True, "Returns correct message")
                else:
                    self.log_test("Root endpoint GET /api/", False, f"Unexpected response: {data}")
            else:
                self.log_test("Root endpoint GET /api/", False, f"Status code: {response.status_code}")
        except Exception as e:
            self.log_test("Root endpoint GET /api/", False, f"Exception: {str(e)}")
    
    def test_status_endpoints(self):
        """Test status check endpoints"""
        # Test POST /api/status
        try:
            test_data = {"client_name": "John Doe Test Client"}
            response = self.session.post(f"{BACKEND_URL}/status", json=test_data)
            
            if response.status_code == 200:
                data = response.json()
                if "id" in data and "client_name" in data and "timestamp" in data:
                    self.log_test("Status creation POST /api/status", True, f"Created status with ID: {data['id']}")
                    status_id = data["id"]
                else:
                    self.log_test("Status creation POST /api/status", False, f"Missing fields in response: {data}")
                    return
            else:
                self.log_test("Status creation POST /api/status", False, f"Status code: {response.status_code}")
                return
        except Exception as e:
            self.log_test("Status creation POST /api/status", False, f"Exception: {str(e)}")
            return
        
        # Test GET /api/status
        try:
            response = self.session.get(f"{BACKEND_URL}/status")
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list) and len(data) > 0:
                    # Check if our created status is in the list
                    found = any(status.get("id") == status_id for status in data)
                    if found:
                        self.log_test("Status retrieval GET /api/status", True, f"Retrieved {len(data)} status checks")
                    else:
                        self.log_test("Status retrieval GET /api/status", False, "Created status not found in list")
                else:
                    self.log_test("Status retrieval GET /api/status", True, "Empty status list returned")
            else:
                self.log_test("Status retrieval GET /api/status", False, f"Status code: {response.status_code}")
        except Exception as e:
            self.log_test("Status retrieval GET /api/status", False, f"Exception: {str(e)}")
    
    def test_contact_form_valid_submission(self):
        """Test valid contact form submission"""
        try:
            test_data = {
                "name": "John Doe",
                "email": "john@example.com",
                "message": "Hi Kerry, I'd love to discuss a potential project collaboration. Your portfolio looks amazing!"
            }
            
            response = self.session.post(f"{BACKEND_URL}/contact", json=test_data)
            
            if response.status_code == 200:
                data = response.json()
                if data.get("success") and data.get("id"):
                    self.log_test("Contact form valid submission", True, f"Message saved with ID: {data['id']}")
                    return data["id"]
                else:
                    self.log_test("Contact form valid submission", False, f"Invalid response structure: {data}")
            else:
                self.log_test("Contact form valid submission", False, f"Status code: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("Contact form valid submission", False, f"Exception: {str(e)}")
        return None
    
    def test_contact_form_validation(self):
        """Test contact form input validation"""
        test_cases = [
            {
                "name": "Empty name test",
                "data": {"name": "", "email": "test@example.com", "message": "This is a test message"},
                "should_fail": True
            },
            {
                "name": "Invalid email test",
                "data": {"name": "Test User", "email": "invalid-email", "message": "This is a test message"},
                "should_fail": True
            },
            {
                "name": "Short message test",
                "data": {"name": "Test User", "email": "test@example.com", "message": "Short"},
                "should_fail": True
            },
            {
                "name": "Long message test",
                "data": {"name": "Test User", "email": "test@example.com", "message": "x" * 1001},
                "should_fail": True
            },
            {
                "name": "Missing name field",
                "data": {"email": "test@example.com", "message": "This is a test message"},
                "should_fail": True
            },
            {
                "name": "Missing email field",
                "data": {"name": "Test User", "message": "This is a test message"},
                "should_fail": True
            },
            {
                "name": "Missing message field",
                "data": {"name": "Test User", "email": "test@example.com"},
                "should_fail": True
            }
        ]
        
        for test_case in test_cases:
            try:
                response = self.session.post(f"{BACKEND_URL}/contact", json=test_case["data"])
                
                if test_case["should_fail"]:
                    if response.status_code in [400, 422]:  # Validation error expected
                        self.log_test(f"Validation: {test_case['name']}", True, "Correctly rejected invalid input")
                    else:
                        self.log_test(f"Validation: {test_case['name']}", False, f"Should have failed but got status: {response.status_code}")
                else:
                    if response.status_code == 200:
                        self.log_test(f"Validation: {test_case['name']}", True, "Valid input accepted")
                    else:
                        self.log_test(f"Validation: {test_case['name']}", False, f"Valid input rejected with status: {response.status_code}")
                        
            except Exception as e:
                self.log_test(f"Validation: {test_case['name']}", False, f"Exception: {str(e)}")
    
    def test_html_sanitization(self):
        """Test HTML tag removal and XSS prevention"""
        # Use fresh sessions to avoid rate limiting
        test_cases = [
            {
                "name": "HTML tags in name",
                "data": {
                    "name": "<script>alert('xss')</script>John Doe",
                    "email": "john@example.com",
                    "message": "This is a legitimate message for testing HTML sanitization."
                }
            },
            {
                "name": "HTML tags in message",
                "data": {
                    "name": "Jane Smith",
                    "email": "jane@example.com",
                    "message": "<b>Bold text</b> and <script>alert('xss')</script> should be cleaned."
                }
            }
        ]
        
        for test_case in test_cases:
            # Use a fresh session for each test to avoid rate limiting
            fresh_session = requests.Session()
            
            try:
                response = fresh_session.post(f"{BACKEND_URL}/contact", json=test_case["data"])
                
                if response.status_code == 200:
                    # Check if message was saved by retrieving contact messages
                    get_response = fresh_session.get(f"{BACKEND_URL}/contact")
                    if get_response.status_code == 200:
                        messages = get_response.json()
                        if messages:
                            # Check the most recent message for sanitization
                            latest_message = messages[0]
                            name_clean = "<script>" not in latest_message.get("name", "")
                            message_clean = "<script>" not in latest_message.get("message", "")
                            
                            if name_clean and message_clean:
                                self.log_test(f"HTML Sanitization: {test_case['name']}", True, "HTML tags properly removed")
                            else:
                                self.log_test(f"HTML Sanitization: {test_case['name']}", False, "HTML tags not properly sanitized")
                        else:
                            self.log_test(f"HTML Sanitization: {test_case['name']}", False, "No messages found to verify sanitization")
                    else:
                        self.log_test(f"HTML Sanitization: {test_case['name']}", False, "Could not retrieve messages to verify sanitization")
                elif response.status_code == 429:
                    self.log_test(f"HTML Sanitization: {test_case['name']}", False, "Rate limited - unable to test HTML sanitization")
                else:
                    self.log_test(f"HTML Sanitization: {test_case['name']}", False, f"Request failed with status: {response.status_code}")
                    
            except Exception as e:
                self.log_test(f"HTML Sanitization: {test_case['name']}", False, f"Exception: {str(e)}")
            
            # Small delay between tests
            time.sleep(0.2)
    
    def test_rate_limiting(self):
        """Test rate limiting on contact form"""
        print("\n🔄 Testing rate limiting (this may take a moment)...")
        
        # Send multiple requests rapidly with same session to maintain IP
        test_data = {
            "name": "Rate Limit Tester",
            "email": "ratelimit@example.com",
            "message": "This is a rate limiting test message to check if the API properly limits requests."
        }
        
        success_count = 0
        rate_limited_count = 0
        responses = []
        
        # Send 8 requests rapidly to trigger rate limit (limit is 5 per hour)
        for i in range(8):
            try:
                response = self.session.post(f"{BACKEND_URL}/contact", json=test_data)
                responses.append(response.status_code)
                
                if response.status_code == 200:
                    success_count += 1
                elif response.status_code == 429:
                    rate_limited_count += 1
                else:
                    print(f"    Unexpected status code on request {i+1}: {response.status_code}")
                
                # Very small delay to avoid overwhelming the server
                time.sleep(0.05)
                
            except Exception as e:
                self.log_test("Rate limiting test", False, f"Exception on request {i+1}: {str(e)}")
                return
        
        print(f"    Response codes: {responses}")
        
        # Rate limiting should trigger at some point
        if rate_limited_count > 0:
            self.log_test("Rate limiting functionality", True, f"Rate limit triggered after {success_count} successful requests")
        else:
            # Check if we got close to the limit or if there might be other factors
            if success_count >= 5:
                self.log_test("Rate limiting functionality", False, f"Rate limit not triggered after {success_count} requests - may be due to distributed IP addresses")
            else:
                self.log_test("Rate limiting functionality", False, f"Unexpected behavior: {success_count} successes, {rate_limited_count} rate limited")
    
    def test_database_integration(self):
        """Test database integration by verifying data persistence"""
        # Use a fresh session to avoid rate limiting issues
        fresh_session = requests.Session()
        
        # Submit a test message
        test_data = {
            "name": "Database Test User",
            "email": "dbtest@example.com",
            "message": "This message is specifically for testing database integration and data persistence."
        }
        
        try:
            # Submit the message
            post_response = fresh_session.post(f"{BACKEND_URL}/contact", json=test_data)
            
            if post_response.status_code == 200:
                post_data = post_response.json()
                message_id = post_data.get("id")
                
                if message_id:
                    # Wait a moment for database write
                    time.sleep(0.5)
                    
                    # Try to retrieve messages to verify persistence
                    get_response = fresh_session.get(f"{BACKEND_URL}/contact")
                    
                    if get_response.status_code == 200:
                        messages = get_response.json()
                        
                        # Look for our test message
                        found_message = None
                        for msg in messages:
                            if msg.get("id") == message_id:
                                found_message = msg
                                break
                        
                        if found_message:
                            # Verify all fields are present and correct
                            required_fields = ["id", "name", "email", "message", "timestamp", "status"]
                            missing_fields = [field for field in required_fields if field not in found_message]
                            
                            if not missing_fields:
                                self.log_test("Database integration", True, f"Message properly stored and retrieved with all fields")
                            else:
                                self.log_test("Database integration", False, f"Missing fields in stored message: {missing_fields}")
                        else:
                            self.log_test("Database integration", False, f"Submitted message with ID {message_id} not found in database")
                    else:
                        self.log_test("Database integration", False, f"Could not retrieve messages: status {get_response.status_code}")
                else:
                    self.log_test("Database integration", False, "No message ID returned from submission")
            elif post_response.status_code == 429:
                self.log_test("Database integration", False, "Rate limited - unable to test database integration due to previous tests")
            else:
                self.log_test("Database integration", False, f"Message submission failed: status {post_response.status_code}")
                
        except Exception as e:
            self.log_test("Database integration", False, f"Exception: {str(e)}")
    
    def run_all_tests(self):
        """Run all backend tests"""
        print("🚀 Starting Backend API Tests for Kerry's Portfolio Website")
        print(f"🔗 Testing backend at: {BACKEND_URL}")
        print("=" * 70)
        
        # Test basic endpoints
        print("\n📡 Testing Basic Endpoints...")
        self.test_root_endpoint()
        self.test_status_endpoints()
        
        # Test contact form functionality
        print("\n📝 Testing Contact Form...")
        self.test_contact_form_valid_submission()
        self.test_contact_form_validation()
        
        # Test database integration first (before rate limiting kicks in)
        print("\n💾 Testing Database Integration...")
        self.test_database_integration()
        
        # Test security features
        print("\n🔒 Testing Security Features...")
        self.test_html_sanitization()
        
        # Test rate limiting last (as it may affect subsequent tests)
        self.test_rate_limiting()
        
        # Print summary
        self.print_summary()
    
    def print_summary(self):
        """Print test summary"""
        print("\n" + "=" * 70)
        print("📊 TEST SUMMARY")
        print("=" * 70)
        
        total_tests = len(self.test_results)
        passed_tests = len([t for t in self.test_results if t["success"]])
        failed_tests = len(self.failed_tests)
        
        print(f"Total Tests: {total_tests}")
        print(f"✅ Passed: {passed_tests}")
        print(f"❌ Failed: {failed_tests}")
        print(f"Success Rate: {(passed_tests/total_tests)*100:.1f}%")
        
        if self.failed_tests:
            print("\n🚨 FAILED TESTS:")
            for test in self.failed_tests:
                print(f"  ❌ {test['test']}: {test['details']}")
        
        print("\n" + "=" * 70)
        
        return failed_tests == 0

if __name__ == "__main__":
    tester = BackendTester()
    success = tester.run_all_tests()
    
    if success:
        print("🎉 All tests passed!")
        sys.exit(0)
    else:
        print("💥 Some tests failed!")
        sys.exit(1)