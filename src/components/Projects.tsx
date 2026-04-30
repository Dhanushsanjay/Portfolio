'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ProjectModal from './ProjectModal';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';

const defaultProjects = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce solution with cart, checkout, and payment integration.',
    techStack: ['Next.js', 'Stripe', 'Tailwind CSS'],
    screenshots: [],
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    id: '2',
    title: 'Task Management App',
    description: 'A beautifully designed Kanban board for team productivity.',
    techStack: ['React', 'Firebase', 'Framer Motion'],
    screenshots: [],
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    id: '3',
    title: 'AI Chat Interface',
    description: 'A sleek, premium chat interface connecting to OpenAI API.',
    techStack: ['Vue', 'Node.js', 'OpenAI'],
    screenshots: [],
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    id: '4',
    title: 'Financial Dashboard',
    description: 'Real-time data visualization dashboard for crypto tracking.',
    techStack: ['React', 'D3.js', 'WebSockets'],
    screenshots: [],
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    id: '5',
    title: 'Portfolio Generator',
    description: 'A tool for developers to generate stunning portfolios.',
    techStack: ['Next.js', 'Supabase', 'CSS Modules'],
    screenshots: [],
    liveUrl: '#',
    githubUrl: '#'
  }
];

export default function Projects() {
  const [projects, setProjects] = useState(defaultProjects);
  const [selectedProject, setSelectedProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "projects"));
        const fetchedProjects: any = [];
        querySnapshot.forEach((doc) => {
          fetchedProjects.push({ id: doc.id, ...doc.data() });
        });
        if (fetchedProjects.length > 0) {
          setProjects(fetchedProjects);
        }
      } catch (error) {
        console.error("Error fetching projects from Firebase:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  return (
    <section id="projects" style={{ background: 'rgba(255,255,255,0.02)' }}>
      <div className="container">
        <h2 style={{ textAlign: 'center', marginBottom: '4rem' }}>
           <span className="text-gradient">Projects</span>
        </h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
          gap: '2rem' 
        }}>
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              className="glass"
              style={{ overflow: 'hidden', cursor: 'pointer', display: 'flex', flexDirection: 'column' }}
              whileHover={{ y: -10, boxShadow: '0 10px 30px rgba(99, 102, 241, 0.2)' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => setSelectedProject(project as any)}
            >
              <div style={{ height: '200px', background: 'var(--surface-color)', position: 'relative' }}>
                {project.screenshots && project.screenshots.length > 0 ? (
                  <img src={project.screenshots[0]} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
                    No Cover Image
                  </div>
                )}
              </div>
              <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{project.title}</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', flex: 1 }}>
                  {project.description.substring(0, 100)}...
                </p>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {project.techStack?.slice(0, 3).map((tech: string, i: number) => (
                    <span key={i} style={{ fontSize: '0.8rem', color: 'var(--accent-color)' }}>#{tech}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
}
