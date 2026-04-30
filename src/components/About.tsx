'use client';
import { motion } from 'framer-motion';
import { Code, Layout, Database, Terminal } from 'lucide-react';

const skills = [
  { name: 'Frontend', icon: <Layout size={24} />, desc: 'React, Next.js, HTML/CSS' },
  { name: 'Backend', icon: <Database size={24} />, desc: 'Node.js, Firebase, SQL' },
  { name: 'UI/UX Design', icon: <Code size={24} />, desc: 'Figma, Prototyping, Wireframing' },
  { name: 'DevOps', icon: <Terminal size={24} />, desc: 'Git, Vercel, Docker' },
];

export default function About() {
  return (
    <section id="about" style={{ position: 'relative' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>About <span className="text-gradient">Me</span></h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '800px', fontSize: '1.1rem', marginBottom: '4rem' }}>
            I am a passionate developer with a strong foundation in modern web technologies. 
            I specialize in bridging the gap between beautiful design and functional engineering, 
            creating digital experiences that are both intuitive and visually stunning.
          </p>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '2rem' 
          }}>
            {skills.map((skill, idx) => (
              <motion.div 
                key={idx}
                className="glass"
                style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}
                whileHover={{ y: -5, borderColor: 'var(--accent-color)' }}
              >
                <div style={{ color: 'var(--accent-color)' }}>{skill.icon}</div>
                <h3 style={{ fontSize: '1.25rem' }}>{skill.name}</h3>
                <p style={{ color: 'var(--text-secondary)' }}>{skill.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
