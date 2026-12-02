import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setTimeout(() => {
      setIsSent(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setIsSent(false), 3000);
    }, 500);
  };

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gray-50">
      <div className="max-w-6xl px-4 mx-auto">
        
        <div className="mb-16 text-center">
          <h1 className="mb-4 text-4xl font-bold text-gray-900">Let's Plan Something Good</h1>
          <p className="text-gray-600">Have a question or need help planning your trip? Our team is here to help.</p>
        </div>

        <div className="grid grid-cols-1 gap-12 p-8 bg-white border border-gray-100 shadow-sm md:grid-cols-2 md:p-12 rounded-3xl">
          
          <div>
            <h2 className="mb-6 text-2xl font-bold text-gray-900">Send us a message</h2>
            
            {isSent && (
              <div className="p-4 mb-6 text-green-700 border border-green-200 rounded-lg bg-green-50">
                Your message has been sent successfully! We will contact you shortly.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block mb-1 text-sm font-medium text-gray-700">Full Name</label>
                <input 
                  type="text" required
                  value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 transition border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                  placeholder="Enter your name" 
                />
              </div>
              <div>
                <label className="block mb-1 text-sm font-medium text-gray-700">Email Address</label>
                <input 
                  type="email" required
                  value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 transition border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                  placeholder="email@example.com" 
                />
              </div>
              <div>
                <label className="block mb-1 text-sm font-medium text-gray-700">Message</label>
                <textarea 
                  required rows="5"
                  value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full px-4 py-3 transition border border-gray-300 rounded-lg outline-none resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                  placeholder="Tell us about your travel plans..."
                ></textarea>
              </div>
              <button type="submit" className="w-full py-3 font-bold text-white transition bg-blue-600 rounded-lg hover:bg-blue-700">
                Send Message
              </button>
            </form>
          </div>

          <div className="flex flex-col justify-center p-8 bg-gray-50 rounded-2xl">
            <h2 className="mb-8 text-2xl font-bold text-gray-900">Contact Information</h2>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 text-blue-600 bg-blue-100 rounded-full"><MapPin size={24} /></div>
                <div>
                  <h4 className="font-bold text-gray-800">Head Office</h4>
                  <p className="text-gray-600">Jl. Sudirman No. 123, South Jakarta, 12190</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 text-blue-600 bg-blue-100 rounded-full"><Phone size={24} /></div>
                <div>
                  <h4 className="font-bold text-gray-800">Phone / WhatsApp</h4>
                  <p className="text-gray-600">+62 812 3456 7890</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 text-blue-600 bg-blue-100 rounded-full"><Mail size={24} /></div>
                <div>
                  <h4 className="font-bold text-gray-800">Email</h4>
                  <p className="text-gray-600">hello@exploreworld.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 text-blue-600 bg-blue-100 rounded-full"><Clock size={24} /></div>
                <div>
                  <h4 className="font-bold text-gray-800">Operating Hours</h4>
                  <p className="text-gray-600">Monday - Friday, 09:00 - 17:00 WIB</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;