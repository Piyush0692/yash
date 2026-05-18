'use client';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import React, { useState } from 'react';

// Replace this with your actual business WhatsApp number (include country code, omit spaces/plus sign)
const WHATSAPP_NUMBER = "919625195603"; 

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ loading: false, success: null, error: null });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  // Helper function to build clean WhatsApp links for support inquiries
  const getWhatsAppLink = () => {
    const baseText = "Hello RYASH Enterprises! I am visiting your contact page and would like to quickly inquire about your premium products.";
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(baseText)}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: null, error: null });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error(`Server error (${response.status}). Check your API route.js file.`);
      }

      const result = await response.json();
      
      if (response.ok && result.success) {
        setStatus({ loading: false, success: 'Thank you! Your message has been sent directly to our team.', error: null });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        throw new Error(result.error || 'Failed to deliver message.');
      }
    } catch (err) {
      setStatus({ loading: false, success: null, error: err.message });
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F8FC] text-slate-800 font-sans antialiased flex flex-col justify-between">
      
     <Navbar />

      {/* 3. Main Content Hero Backdrop with Form Overlay */}
      <main 
        className="w-full flex-grow relative bg-cover bg-center bg-no-repeat flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8"
        style={{ 
          backgroundImage: `url('/bg.png')` 
        }}
      >
        {/* Soft blur glass-morphism overlay container for form alignment */}
        <div className="w-full max-w-3xl bg-white/75 backdrop-blur-md rounded-2xl p-8 md:p-12 border border-white/40 shadow-xl flex flex-col items-center">
          
          <h1 className="text-3xl md:text-4xl font-serif font-light tracking-widest text-slate-900 uppercase text-center mb-10">
            Send Us A Message
          </h1>

          <form className="w-full space-y-6" onSubmit={handleSubmit}>
            
            {/* Input Row 1: Name & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="YOUR FULL NAME"
                className="w-full px-5 py-4 bg-white border border-slate-200 rounded-lg text-xs font-medium tracking-wider text-slate-800 placeholder-slate-400/90 uppercase focus:outline-none focus:border-[#7099C2] focus:ring-1 focus:ring-[#7099C2]/30 transition-all duration-200 shadow-sm"
                required
              />
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="YOUR EMAIL ADDRESS"
                className="w-full px-5 py-4 bg-white border border-slate-200 rounded-lg text-xs font-medium tracking-wider text-slate-800 placeholder-slate-400/90 uppercase focus:outline-none focus:border-[#7099C2] focus:ring-1 focus:ring-[#7099C2]/30 transition-all duration-200 shadow-sm"
                required
              />
            </div>

            {/* Input Row 2: Subject */}
            <input
              type="text"
              id="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="SUBJECT"
              className="w-full px-5 py-4 bg-white border border-slate-200 rounded-lg text-xs font-medium tracking-wider text-slate-800 placeholder-slate-400/90 uppercase focus:outline-none focus:border-[#7099C2] focus:ring-1 focus:ring-[#7099C2]/30 transition-all duration-200 shadow-sm"
              required
            />

            {/* Input Row 3: Message Textarea */}
            <textarea
              id="message"
              rows={5}
              value={formData.message}
              onChange={handleChange}
              placeholder="YOUR MESSAGE"
              className="w-full px-5 py-4 bg-white border border-slate-200 rounded-lg text-xs font-medium tracking-wider text-slate-800 placeholder-slate-400/90 uppercase focus:outline-none focus:border-[#7099C2] focus:ring-1 focus:ring-[#7099C2]/30 transition-all duration-200 resize-none shadow-sm"
              required
            ></textarea>

            {/* Dynamic Status Notifications inside Card frame */}
            {status.success && <p className="text-xs tracking-wide text-green-700 bg-green-50/90 p-4 rounded-lg border border-green-100 font-medium text-center">{status.success}</p>}
            {status.error && <p className="text-xs tracking-wide text-red-600 bg-red-50/90 p-4 rounded-lg border border-red-100 font-medium text-center">{status.error}</p>}

            {/* Submit Button Component */}
            <div className="pt-2 flex justify-center">
              <button
                type="submit"
                disabled={status.loading}
                className="w-full sm:w-80 py-4 bg-[#7099C2] disabled:bg-slate-400 text-white font-medium text-xs tracking-widest uppercase rounded-lg hover:bg-[#5a84b0] transition-colors duration-300 shadow-md active:scale-[0.99] transform"
              >
                {status.loading ? 'SENDING...' : 'SEND MESSAGE'}
              </button>
            </div>
          </form>

        </div>
      </main>

      {/* 6. GLOBAL FLOATING STICKY WHATSAPP BRANDING ICON */}
      <a
        href={getWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-[90] bg-[#25D366] text-white p-3.5 rounded-full shadow-[0_8px_30px_rgb(37,211,102,0.4)] hover:bg-[#20ba5a] hover:scale-110 active:scale-95 transition-all duration-300 ease-out group"
        title="Chat with us on WhatsApp"
      >
        <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397 0 11.966 0c3.178.001 6.169 1.24 8.424 3.496 2.254 2.256 3.491 5.249 3.491 8.425 0 6.571-5.337 11.917-11.91 11.917-2.005-.001-3.973-.505-5.717-1.46L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.963C16.528 2.028 14.07 1.001 11.45 1c-5.44 0-9.866 4.372-9.87 9.802 0 1.689.462 3.336 1.339 4.793l-.987 3.6 3.715-.966zM17.16 14.3c-.3-.15-1.785-.88-2.04-.975-.255-.095-.44-.14-.625.14-.185.28-.715.88-.875 1.065-.16.185-.32.21-.62.06-1.3-.65-2.22-1.15-3.09-2.65-.23-.4-.23-.83-.08-1.13.14-.28.3-.46.45-.69.15-.22.2-.38.3-.57.1-.19.05-.36-.025-.51-.075-.15-.625-1.51-.855-2.065-.225-.54-.455-.465-.625-.475-.165-.01-.355-.01-.545-.01-.19 0-.5.07-.76.36-.26.29-1 .98-1 2.38s1.02 2.75 1.16 2.94c.14.19 2.01 3.075 4.86 4.3.68.29 1.21.47 1.62.6.68.22 1.3.19 1.79.11.55-.08 1.78-.73 2.03-1.43.25-.7.25-1.29.17-1.42-.08-.13-.25-.21-.55-.36z"/>
        </svg>
        <span className="absolute right-14 top-1/2 -translate-y-1/2 bg-slate-900 text-white text-[11px] font-medium tracking-wide px-2.5 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-md">
          Chat with us
        </span>
      </a>

      <Footer />
    </div>
  );
}