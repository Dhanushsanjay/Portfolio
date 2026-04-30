'use client';

import { useState, useEffect } from 'react';
import { collection, getDocs, addDoc, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db, auth } from '@/lib/firebase';
import { signOut } from 'firebase/auth';
import { Plus, Edit2, Trash2, LogOut, Image as ImageIcon } from 'lucide-react';

export default function Dashboard() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [techStack, setTechStack] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [screenshots, setScreenshots] = useState<string[]>([]);
  const [imageUrlInput, setImageUrlInput] = useState('');

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, "projects"));
      const data: any = [];
      querySnapshot.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() });
      });
      setProjects(data);
    } catch (error) {
      console.error("Error fetching projects: ", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleLogout = () => {
    signOut(auth);
  };

  const handleAddImageUrl = () => {
    if (imageUrlInput.trim()) {
      setScreenshots((prev) => [...prev, imageUrlInput.trim()]);
      setImageUrlInput('');
    }
  };

  const removeScreenshot = (index: number) => {
    setScreenshots((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const projectData = {
      title,
      description,
      techStack: techStack.split(',').map(s => s.trim()),
      liveUrl,
      githubUrl,
      screenshots
    };

    try {
      if (editingId) {
        await updateDoc(doc(db, "projects", editingId), projectData);
      } else {
        await addDoc(collection(db, "projects"), projectData);
      }
      setShowModal(false);
      resetForm();
      fetchProjects();
    } catch (error) {
      console.error("Error saving document: ", error);
      alert("Failed to save project.");
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this project?")) {
      await deleteDoc(doc(db, "projects", id));
      fetchProjects();
    }
  };

  const openEdit = (project: any) => {
    setEditingId(project.id);
    setTitle(project.title);
    setDescription(project.description);
    setTechStack(project.techStack.join(', '));
    setLiveUrl(project.liveUrl || '');
    setGithubUrl(project.githubUrl || '');
    setScreenshots(project.screenshots || []);
    setShowModal(true);
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setDescription('');
    setTechStack('');
    setLiveUrl('');
    setGithubUrl('');
    setScreenshots([]);
    setImageUrlInput('');
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <h2>Admin Dashboard</h2>
        <button onClick={handleLogout} className="btn btn-secondary" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <LogOut size={18} /> Logout
        </button>
      </header>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h3>Your Projects</h3>
        <button onClick={() => { resetForm(); setShowModal(true); }} className="btn btn-primary" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <Plus size={18} /> Add Project
        </button>
      </div>

      {loading ? (
        <p>Loading projects...</p>
      ) : projects.length === 0 ? (
        <p style={{ color: 'var(--text-secondary)' }}>No projects found. Add one to get started!</p>
      ) : (
        <div style={{ display: 'grid', gap: '1rem' }}>
          {projects.map((project) => (
            <div key={project.id} className="glass" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{project.title}</h4>
                <p style={{ color: 'var(--text-secondary)' }}>{project.techStack?.join(', ')}</p>
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button onClick={() => openEdit(project)} className="btn btn-secondary" style={{ padding: '0.5rem' }}>
                  <Edit2 size={18} />
                </button>
                <button onClick={() => handleDelete(project.id)} className="btn btn-secondary" style={{ padding: '0.5rem', color: '#ef4444', borderColor: '#ef4444' }}>
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(5px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '2rem'
        }}>
          <div className="glass" style={{ width: '100%', maxWidth: '800px', maxHeight: '90vh', overflowY: 'auto', padding: '2rem' }}>
            <h3 style={{ marginBottom: '2rem' }}>{editingId ? 'Edit Project' : 'Add New Project'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div>
                  <label>Title</label>
                  <input type="text" value={title} onChange={e => setTitle(e.target.value)} required />
                </div>
                <div>
                  <label>Tech Stack (comma separated)</label>
                  <input type="text" value={techStack} onChange={e => setTechStack(e.target.value)} placeholder="React, Next.js, Firebase" required />
                </div>
              </div>
              
              <div style={{ marginBottom: '1.5rem' }}>
                <label>Description (Supports HTML)</label>
                <textarea rows={5} value={description} onChange={e => setDescription(e.target.value)} required />
              </div>



              <div style={{ marginBottom: '2rem' }}>
                <label>Screenshots (Paste Image URLs)</label>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                  {screenshots.map((url, idx) => (
                    <div key={idx} style={{ position: 'relative', width: '100px', height: '100px' }}>
                      <img src={url} alt="screenshot" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px' }} />
                      <button type="button" onClick={() => removeScreenshot(idx)} style={{ position: 'absolute', top: -5, right: -5, background: 'red', color: 'white', borderRadius: '50%', width: 20, height: 20, border: 'none', cursor: 'pointer' }}>×</button>
                    </div>
                  ))}
                  
                  <div style={{ display: 'flex', gap: '0.5rem', width: '100%', marginTop: '0.5rem' }}>
                    <input 
                      type="url" 
                      placeholder="Paste image URL (e.g., from Imgur, Postimages) and click Add" 
                      value={imageUrlInput}
                      onChange={e => setImageUrlInput(e.target.value)}
                      style={{ flex: 1, marginBottom: 0 }}
                    />
                    <button type="button" onClick={handleAddImageUrl} className="btn btn-secondary" style={{ padding: '0 1rem' }}>
                      Add URL
                    </button>
                  </div>
                </div>
                <small style={{ color: 'var(--text-secondary)' }}>Since Firebase Storage is off, you can upload your images to a free site like <a href="https://postimages.org/" target="_blank" style={{ color: 'var(--accent-color)' }}>postimages.org</a> and paste the Direct Link here!</small>
              </div>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                <button type="button" onClick={() => setShowModal(false)} className="btn btn-secondary">Cancel</button>
                <button type="submit" className="btn btn-primary">Save Project</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
