'use client';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Contact() {
  const [status, setStatus] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('Sending...');
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", "9af6b5fc-98b5-47f0-a263-442728ccff76");
    formData.append("ccemail", "dhanushsanjay445@gmail.com");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      if (res.ok) {
        setStatus("Message Sent Successfully!");
        form.reset();
        setTimeout(() => setStatus(''), 3000);
      } else {
        setStatus("Something went wrong.");
        setTimeout(() => setStatus(''), 3000);
      }
    } catch (err) {
      setStatus("Failed to send.");
      setTimeout(() => setStatus(''), 3000);
    }
  };

  return (
    <section id="contact">
      <div className="container">
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
          <h2>Get in <span className="text-gradient">Touch</span></h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem' }}>
            Have a project in mind or just want to say hi? Feel free to reach out.
          </p>

          <form className="glass" style={{ padding: '3rem', textAlign: 'left' }} onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Name</label>
              <input type="text" name="name" placeholder="John Doe" required />
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Email</label>
              <input type="email" name="email" placeholder="john@example.com" required />
            </div>
            <div style={{ marginBottom: '2rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Message</label>
              <textarea name="message" rows={5} placeholder="Tell me about your project..." required></textarea>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', transition: 'all 0.3s ease' }}>
              {status || 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
