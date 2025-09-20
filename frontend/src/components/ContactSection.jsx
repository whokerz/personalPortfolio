import React, { useState } from 'react';
import { Mail, Phone, MessageCircle, Send, User, FileText, Loader2 } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useToast } from '../hooks/use-toast';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ContactSection = ({ data }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const response = await axios.post(`${API}/contact`, formData);
      
      if (response.data.success) {
        toast({
          title: "Message Sent! 🎉",
          description: response.data.message,
        });
        setFormData({ name: '', email: '', message: '' });
      }
    } catch (error) {
      console.error('Contact form error:', error);
      
      let errorMessage = "Please try again or contact directly via email/WhatsApp.";
      
      if (error.response?.status === 429) {
        errorMessage = "Too many requests. Please try again later.";
      } else if (error.response?.data?.detail) {
        errorMessage = error.response.data.detail;
      }
      
      toast({
        title: "Error sending message",
        description: errorMessage,
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent("Hi! I found your portfolio and would love to connect.");
    window.open(`https://wa.me/${data.whatsapp.replace(/[^0-9]/g, '')}?text=${message}`, '_blank');
  };

  return (
    <section id="contact" className="section-padding bg-gradient-to-br from-[#C6DEF1]/20 to-[#F2C6DE]/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="section-title">Let's Connect!</h2>
          <p className="section-subtitle">Ready to chat about opportunities, projects, or just say hello?</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div className="glass-card p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-6 text-gray-800">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="form-group">
                <label className="form-label">
                  <User className="w-4 h-4 mr-2" />
                  Your Name
                </label>
                <Input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="What should I call you?"
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  <Mail className="w-4 h-4 mr-2" />
                  Email Address
                </label>
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="your.email@example.com"
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  <FileText className="w-4 h-4 mr-2" />
                  Your Message
                </label>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell me about your project, opportunity, or just say hello!"
                  rows={4}
                  required
                  className="form-input"
                />
              </div>

              <Button type="submit" className="submit-btn w-full" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </div>

          {/* Contact Info & WhatsApp */}
          <div className="space-y-6">
            <div className="glass-card p-6 rounded-2xl">
              <h3 className="text-xl font-bold mb-4 text-gray-800">Get in Touch</h3>
              <div className="space-y-4">
                <div className="contact-item">
                  <Mail className="w-5 h-5 text-[#DBCDF0]" />
                  <span>{data.email}</span>
                </div>
                <div className="contact-item">
                  <Phone className="w-5 h-5 text-[#F2C6DE]" />
                  <span>{data.phone}</span>
                </div>
              </div>
            </div>

            <div className="whatsapp-section glass-card p-6 rounded-2xl text-center">
              <div className="whatsapp-icon mb-4">
                <MessageCircle className="w-12 h-12 mx-auto text-[#25D366]" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">WhatsApp Me!</h3>
              <p className="text-gray-600 mb-4">
                Prefer instant messaging? Let's chat on WhatsApp!
              </p>
              <Button 
                onClick={handleWhatsApp}
                className="whatsapp-btn"
                style={{ backgroundColor: '#25D366', color: 'white' }}
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Start WhatsApp Chat
              </Button>
            </div>

            <div className="fun-contact-card glass-card p-6 rounded-2xl">
              <h4 className="text-lg font-semibold mb-3 text-gray-800">Quick Connect Facts</h4>
              <div className="space-y-2 text-sm text-gray-700">
                <p>☕ Best time to reach me: Morning coffee hours (9-11 AM)</p>
                <p>🚀 Response time: Usually within 24 hours</p>
                <p>💬 Favorite topics: AI, app development, and new tech!</p>
                <p>🎯 Always excited about: New projects and collaborations</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;