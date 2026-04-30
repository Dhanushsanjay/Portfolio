'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, ChevronLeft, ChevronRight } from 'lucide-react';

export default function ProjectModal({ project, onClose }: { project: any, onClose: () => void }) {
  const [currentImage, setCurrentImage] = useState(0);

  if (!project) return null;

  const nextImage = () => {
    if (project.screenshots && project.screenshots.length > 0) {
      setCurrentImage((prev) => (prev + 1) % project.screenshots.length);
    }
  };

  const prevImage = () => {
    if (project.screenshots && project.screenshots.length > 0) {
      setCurrentImage((prev) => (prev - 1 + project.screenshots.length) % project.screenshots.length);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.8)',
          backdropFilter: 'blur(10px)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem'
        }}
        onClick={onClose}
      >
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 50, opacity: 0 }}
          style={{
            background: 'var(--bg-color)',
            border: '1px solid var(--surface-border)',
            borderRadius: '24px',
            width: '100%',
            maxWidth: '1000px',
            maxHeight: '90vh',
            overflowY: 'auto',
            position: 'relative'
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <button 
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '1.5rem',
              right: '1.5rem',
              background: 'var(--surface-color)',
              border: '1px solid var(--surface-border)',
              color: 'white',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 10
            }}
          >
            <X size={20} />
          </button>

          <div style={{ padding: '2rem' }}>
            <h2 style={{ marginBottom: '1rem' }}>{project.title}</h2>
            
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
              {project.techStack?.map((tech: string, idx: number) => (
                <span key={idx} style={{
                  padding: '0.25rem 0.75rem',
                  background: 'rgba(99, 102, 241, 0.1)',
                  color: 'var(--accent-color)',
                  borderRadius: '20px',
                  fontSize: '0.875rem'
                }}>
                  {tech}
                </span>
              ))}
            </div>

            {project.screenshots && project.screenshots.length > 0 ? (
              <div style={{ position: 'relative', marginBottom: '2rem', borderRadius: '16px', overflow: 'hidden', aspectRatio: '16/9', background: '#111' }}>
                <img 
                  src={project.screenshots[currentImage]} 
                  alt={`${project.title} screenshot ${currentImage + 1}`}
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
                {project.screenshots.length > 1 && (
                  <>
                    <button onClick={prevImage} style={navBtnStyle({ left: '1rem' })}><ChevronLeft /></button>
                    <button onClick={nextImage} style={navBtnStyle({ right: '1rem' })}><ChevronRight /></button>
                  </>
                )}
              </div>
            ) : (
               <div style={{ height: '300px', background: 'var(--surface-color)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem' }}>
                  No screenshots available
               </div>
            )}

            <div style={{ color: 'var(--text-secondary)', lineHeight: '1.8', marginBottom: '2rem' }} dangerouslySetInnerHTML={{ __html: project.description }} />


          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

const navBtnStyle = (pos: any) => ({
  position: 'absolute' as 'absolute',
  top: '50%',
  transform: 'translateY(-50%)',
  background: 'rgba(0,0,0,0.5)',
  color: 'white',
  border: 'none',
  borderRadius: '50%',
  width: '40px',
  height: '40px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  backdropFilter: 'blur(4px)',
  ...pos
});
