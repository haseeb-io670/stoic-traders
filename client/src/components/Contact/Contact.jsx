import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <section className="py-20 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div>
            <h2 className="section-title text-left">
              Get in Touch
            </h2>
            <p className="section-subtitle text-left">
              Have questions about our collection? Need styling advice? 
              We're here to help you find the perfect pieces for your professional wardrobe.
            </p>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-display font-medium text-primary mb-3">
                  Customer Service
                </h3>
                <p className="text-gray-medium mb-2">
                  Email: support@stoictrader.com
                </p>
                <p className="text-gray-medium">
                  Phone: +1 (555) 123-4567
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-display font-medium text-primary mb-3">
                  Business Hours
                </h3>
                <p className="text-gray-medium mb-1">
                  Monday - Friday: 9:00 AM - 6:00 PM EST
                </p>
                <p className="text-gray-medium mb-1">
                  Saturday: 10:00 AM - 4:00 PM EST
                </p>
                <p className="text-gray-medium">
                  Sunday: Closed
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-display font-medium text-primary mb-3">
                  Showroom
                </h3>
                <p className="text-gray-medium">
                  123 Financial District<br />
                  New York, NY 10004<br />
                  United States
                </p>
              </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-primary mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="input-field"
                  placeholder="Your full name"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-primary mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="input-field"
                  placeholder="your.email@example.com"
                />
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-primary mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="input-field"
                  placeholder="How can we help you?"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-primary mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="input-field resize-none"
                  placeholder="Tell us more about your inquiry..."
                />
              </div>
              
              <button type="submit" className="btn-primary w-full">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;