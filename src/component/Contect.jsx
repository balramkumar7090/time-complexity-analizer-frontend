import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState('');

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus('Sending...');

    // EmailJS Credentials (Inhe aapne EmailJS dashboard se replace karein)
    // Service ID, Template ID, aur Public Key
    emailjs.sendForm(
      'service_6sn5pn7', 
      'template_84wpwid', 
      form.current, 
      'XYwFBzdlDpJgQ6Tn5'
    )
    .then((result) => {
        console.log(result.text);
        setStatus('Message sent successfully! ✅');
        e.target.reset(); // Form clear karne ke liye
    }, (error) => {
        console.log(error.text);
        setStatus('Failed to send message. ❌ Please try again.');
    });
  };

  const greyBackgroundStyle = {
    backgroundColor: '#111827', // Dark theme matching your navbar
    padding: '40px 20px',
    minHeight: 'calc(100vh - 64px)',
    display: 'flex',
    alignItems: 'center'
  };

  return (
    <div style={greyBackgroundStyle}>
      <div style={{ 
        maxWidth: '500px', 
        margin: '0 auto', 
        backgroundColor: '#1f2937', 
        padding: '40px', 
        borderRadius: '16px', 
        boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
        border: '1px solid #374151',
        width: '100%'
      }}>
        <h1 style={{ color: '#F3F4F6', marginBottom: '10px', textAlign: 'center', fontSize: '24px' }}>Contact Support</h1>
        <p style={{ color: '#9CA3AF', textAlign: 'center', marginBottom: '30px', fontSize: '14px' }}>
          Have a question? Send us a message and we'll get back to you.
        </p>
        
        <form ref={form} onSubmit={sendEmail} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ color: '#D1D5DB', display: 'block', marginBottom: '8px', fontSize: '14px' }}>Full Name</label>
            <input 
              type="text" 
              name="user_name" // EmailJS template mein isi name se access hoga
              placeholder="Your Name" 
              required
              style={{ width: '100%', padding: '12px', border: '1px solid #4B5563', borderRadius: '8px', backgroundColor: '#374151', color: 'white', outline: 'none' }} 
            />
          </div>

          <div>
            <label style={{ color: '#D1D5DB', display: 'block', marginBottom: '8px', fontSize: '14px' }}>Email Address</label>
            <input 
              type="email" 
              name="user_email" 
              placeholder="email@example.com" 
              required
              style={{ width: '100%', padding: '12px', border: '1px solid #4B5563', borderRadius: '8px', backgroundColor: '#374151', color: 'white', outline: 'none' }} 
            />
          </div>

          <div>
            <label style={{ color: '#D1D5DB', display: 'block', marginBottom: '8px', fontSize: '14px' }}>Message</label>
            <textarea 
              name="message" 
              placeholder="How can we help?" 
              rows="4"
              required
              style={{ width: '100%', padding: '12px', border: '1px solid #4B5563', borderRadius: '8px', backgroundColor: '#374151', color: 'white', outline: 'none', resize: 'none' }}
            ></textarea>
          </div>

          <button 
            type="submit"
            style={{ 
              backgroundColor: '#2563EB', 
              color: 'white', 
              padding: '12px', 
              border: 'none', 
              borderRadius: '8px', 
              cursor: 'pointer',
              fontWeight: 'bold',
              transition: 'background 0.3s'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#1d4ed8'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#2563EB'}
          >
            Send Message
          </button>

          {status && (
            <p style={{ 
              textAlign: 'center', 
              color: status.includes('successfully') ? '#10B981' : '#EF4444',
              fontSize: '14px',
              marginTop: '10px'
            }}>
              {status}
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default Contact;