"use client";

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import EndCTA from '@/components/sections/EndCTA';
import { motion, AnimatePresence } from 'framer-motion';

import Link from 'next/link';
import { projects as localProjects } from '@/data/projects';
import type { Project } from '@/types';
import { fetchProjects } from '@/lib/supabase';

const Projects = () => {
    const [activeCategory, setActiveCategory] = useState<'Website Design' | 'Branding'>('Website Design');
    const [projects, setProjects] = useState<Project[]>(localProjects);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadProjects = async () => {
            try {
                const dynamicProjects = await fetchProjects();
                if (dynamicProjects && dynamicProjects.length > 0) {
                    setProjects(dynamicProjects);
                }
            } catch (err) {
                console.error('Failed to load dynamic projects:', err);
            } finally {
                setLoading(false);
            }
        };
        loadProjects();
    }, []);

    const filteredProjects = projects.filter((p: Project) => p.filterCategory === activeCategory || p.filterCategory === 'Both');

    const categories: ('Website Design' | 'Branding')[] = ['Website Design', 'Branding'];

    return (
        <main>
            <Header />
            <section className="section" style={{ background: '#fff', paddingTop: '150px' }}>
                <div className="container">
                    <div className="projects-header" style={{ marginBottom: '3rem' }}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <span style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.2rem', textTransform: 'uppercase' }}>
                                Portfolio
                            </span>
                            <h1 style={{ fontSize: 'clamp(3rem, 10vw, 5rem)', marginTop: '1rem', lineHeight: 1.1 }}>
                                All Projects
                            </h1>
                        </motion.div>
                    </div>

                    <div className="filter-container" style={{ marginBottom: '4rem', display: 'flex', gap: '2rem' }}>
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    padding: '0 0 0.5rem 0',
                                    cursor: 'pointer',
                                    fontSize: '1rem',
                                    fontWeight: 600,
                                    color: activeCategory === cat ? '#000' : '#888',
                                    borderBottom: `2px solid ${activeCategory === cat ? 'var(--accent)' : 'transparent'}`,
                                    transition: 'all 0.3s ease',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.1em'
                                }}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {loading ? (
                        <div style={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <div className="spin" style={{ width: '40px', height: '40px', border: '2px solid #eee', borderTopColor: 'var(--accent)', borderRadius: '50%' }} />
                        </div>
                    ) : (
                        <motion.div
                            layout
                            className="showcase-grid"
                        >
                            <AnimatePresence mode="popLayout">
                                {filteredProjects.map((project, index) => (
                                    <motion.div
                                        key={project.id}
                                        layout
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ duration: 0.8, delay: index * 0.1 }}
                                    >
                                        <Link href={`/projects/${project.id}`}
                                            className="showcase-link"
                                            style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
                                        >
                                            <div style={{
                                                aspectRatio: '16/10',
                                                background: project.image ? '#000' : project.color,
                                                marginBottom: '1.5rem',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                overflow: 'hidden',
                                                position: 'relative'
                                            }} className="showcase-card">
                                                {project.image ? (
                                                    <>
                                                        <motion.img
                                                            src={project.image}
                                                            alt={project.title}
                                                            style={{
                                                                width: '100%',
                                                                height: '100%',
                                                                objectFit: 'cover',
                                                                position: 'absolute',
                                                                top: 0,
                                                                left: 0
                                                            }}
                                                            className="showcase-image"
                                                        />
                                                        <div style={{
                                                            position: 'absolute',
                                                            top: 0,
                                                            left: 0,
                                                            width: '100%',
                                                            height: '100%',
                                                            background: 'rgba(0,0,0,0.1)',
                                                            zIndex: 1
                                                        }} />
                                                        {project.logo && (
                                                            <motion.img
                                                                src={project.logo}
                                                                alt={`${project.title} Logo`}
                                                                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                                                                className="showcase-logo"
                                                                style={{
                                                                    position: 'relative',
                                                                    zIndex: 2,
                                                                    maxWidth: '20%',
                                                                    maxHeight: '20%',
                                                                    objectFit: 'contain'
                                                                }}
                                                            />
                                                        )}
                                                    </>
                                                ) : (
                                                    <>
                                                        <motion.div
                                                            whileHover={{ scale: 1.05 }}
                                                            transition={{ duration: 0.6 }}
                                                            style={{ width: '100%', height: '100%', background: project.color }}
                                                        />
                                                        <span style={{ position: 'absolute', fontWeight: 700, opacity: 0.2 }}>VIEW PROJECT</span>
                                                    </>
                                                )}
                                            </div>
                                            <p style={{ fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem', color: 'var(--accent)' }}>
                                                {project.category}
                                            </p>
                                            <h3 style={{ fontSize: '1.5rem', textTransform: 'none' }}>{project.title}</h3>
                                        </Link>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </motion.div>
                    )}
                </div>
                <style>{`
                    .filter-container {
                        scrollbar-width: none;
                        -ms-overflow-style: none;
                    }
                    .filter-container::-webkit-scrollbar {
                        display: none;
                    }
                    @media (max-width: 768px) {
                        .filter-container {
                            gap: 1.5rem !important;
                            overflow-x: auto;
                            padding-bottom: 0.5rem;
                        }
                    }
                `}</style>
            </section>

            <EndCTA />
        </main>
    );
};

export default Projects;
