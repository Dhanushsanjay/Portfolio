'use client';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden',
      paddingTop: '6rem'
    }}>
      {/* Background glowing orbs */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '10%',
        width: '400px',
        height: '400px',
        background: 'var(--accent-glow)',
        filter: 'blur(150px)',
        borderRadius: '50%',
        zIndex: -1
      }} />
      <div style={{
        position: 'absolute',
        bottom: '10%',
        right: '10%',
        width: '300px',
        height: '300px',
        background: 'rgba(6, 182, 212, 0.3)',
        filter: 'blur(120px)',
        borderRadius: '50%',
        zIndex: -1
      }} />

      <div className="container" style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between', 
        gap: '4rem', 
        flexWrap: 'wrap-reverse' 
      }}>
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-text-center"
          style={{ flex: '1 1 400px', maxWidth: '600px' }}
        >
          <h2 style={{ color: 'var(--accent-color)', fontSize: '1.25rem', marginBottom: '1rem', letterSpacing: '2px' }}>
            HI, I'M DHANUSH KUMAR
          </h2>
          <h1 style={{ marginBottom: '1.5rem' }}>
            Full Stack <br />
            <span className="text-gradient">Web Developer</span>
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '2.5rem', maxWidth: '600px' }}>
            I build premium, high-performance web applications with a focus on exceptional user experiences and modern design aesthetics.
          </p>
          <div className="hero-buttons" style={{ display: 'flex', gap: '1rem' }}>
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="#contact" className="btn btn-secondary">Contact Me</a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ flex: '1 1 300px', display: 'flex', justifyContent: 'center' }}
        >
          <div style={{
            position: 'relative',
            width: '100%',
            maxWidth: '400px',
            aspectRatio: '3/4',
            borderRadius: '24px',
            overflow: 'hidden',
            boxShadow: '0 20px 40px rgba(99, 102, 241, 0.3)',
            border: '1px solid var(--surface-border)'
          }}>
             <img 
               src="/profile.jpg" 
               alt="Dhanush Kumar" 
               style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }}
             />
             <div style={{ 
               position: 'absolute', 
               inset: 0, 
               background: 'linear-gradient(to top, var(--bg-color), transparent 40%)' 
             }} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
