"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { projects as localProjects } from '@/data/projects';
import Header from '@/components/Header';
import EndCTA from '@/components/sections/EndCTA';
import { fetchProjects } from '@/lib/supabase';
import type { Project } from '@/types';

const ProjectDetail = () => {
    const params = useParams();
    const slug = params?.slug as string;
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

    const project = projects.find(p => p.id === slug);

    // Find next project for navigation
    const currentIndex = projects.findIndex(p => p.id === slug);
    const nextProject = projects[(currentIndex + 1) % projects.length];

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    if (loading) {
        return (
            <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fff' }}>
                <Header />
                <div className="spin" style={{ width: '40px', height: '40px', border: '2px solid #eee', borderTopColor: 'var(--accent)', borderRadius: '50%' }} />
            </div>
        );
    }

    if (!project) {
        return (
            <div style={{ padding: '100px', textAlign: 'center' }}>
                <Header />
                <h1>Project not found</h1>
                <Link href="/projects" className="btn btn-dark" style={{ marginTop: '20px', display: 'inline-block' }}>Back to Projects</Link>
            </div>
        );
    }

    return (
        <main>
            <Header variant="light" />

            {/* Project Hero */}
            <section className="project-hero" style={{
                minHeight: '80vh',
                paddingTop: '30vh',
                paddingBottom: '10vh',
                background: project.color,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden'
            }}>
                {/* Background Image/Color Overlay */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: project.heroImage
                        ? `linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.8))`
                        : 'rgba(0,0,0,0.5)',
                    zIndex: 1
                }} />

                {project.heroImage && (
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        backgroundImage: `url("${project.heroImage}")`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        zIndex: 0
                    }} />
                )}
                <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span style={{
                            textTransform: 'uppercase',
                            letterSpacing: '0.2em',
                            fontSize: '0.8rem',
                            fontWeight: 700,
                            marginBottom: '1.5rem',
                            display: 'block',
                            color: 'rgba(255,255,255,0.7)'
                        }}>
                            {project.category}
                        </span>
                        <h1 style={{
                            fontSize: 'clamp(3.5rem, 12vw, 8rem)',
                            lineHeight: 0.9,
                            marginBottom: '4rem',
                            maxWidth: '1200px',
                            color: '#fff'
                        }}>
                            {project.title}
                        </h1>

                        <div className="project-meta" style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                            gap: '2rem',
                            borderTop: '1px solid rgba(255,255,255,0.2)',
                            paddingTop: '2rem',
                            maxWidth: '800px',
                            color: '#fff'
                        }}>
                            <div>
                                <h5 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '0.5rem', letterSpacing: '0.1em' }}>Client</h5>
                                <p style={{ fontWeight: 600, color: '#fff' }}>{project.client}</p>
                            </div>
                            <div>
                                <h5 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '0.5rem', letterSpacing: '0.1em' }}>Year</h5>
                                <p style={{ fontWeight: 600, color: '#fff' }}>{project.year}</p>
                            </div>
                            <div>
                                <h5 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '0.5rem', letterSpacing: '0.1em' }}>Services</h5>
                                <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontWeight: 600, color: '#fff' }}>
                                    {project.services.map((s, i) => <li key={i}>{s}</li>)}
                                </ul>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Project Deep Dive */}
            <section className="section" style={{ background: '#fff' }}>
                <div className="container">
                    <div className="project-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', marginBottom: '8rem', alignItems: 'center' }}>
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>About the Project</h2>
                            <p style={{ fontSize: '1.2rem', lineHeight: 1.6, opacity: 0.8 }}>
                                {project.description}
                            </p>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}
                        >
                            {project.aboutImage ? (
                                <img
                                    src={project.aboutImage}
                                    alt={`${project.title} - Logo Design`}
                                    style={{ width: '100%', maxWidth: '450px', height: 'auto', boxShadow: '0 20px 60px rgba(0,0,0,0.1)', objectFit: 'cover' }}
                                />
                            ) : project.logo ? (
                                <img
                                    src={project.logo}
                                    alt={`${project.title} Logo`}
                                    style={{ width: '100%', maxWidth: '300px', height: 'auto', objectFit: 'contain' }}
                                />
                            ) : (
                                <div style={{ width: '100%', height: '350px', background: '#f5f5f5', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999', fontSize: '0.9rem' }}>
                                    Project Image
                                </div>
                            )}
                        </motion.div>
                    </div>

                    <div className="project-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', marginBottom: '6rem' }}>
                        <div className="challenge-block">
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--accent)' }}>The Challenge</h3>
                            <p style={{ lineHeight: 1.6, opacity: 0.8 }}>{project.challenge}</p>
                        </div>
                        <div className="solution-block">
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--accent)' }}>Our Solution</h3>
                            <p style={{ lineHeight: 1.6, opacity: 0.8 }}>{project.solution}</p>
                        </div>
                    </div>

                    {/* Image Gallery */}
                    <div className="gallery-grid" style={{ marginBottom: '8rem' }}>
                        {project.bannerImage ? (
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                style={{ marginBottom: '2rem' }}
                            >
                                <img src={project.bannerImage} alt={`${project.title} Banner`} style={{ width: '100%', height: 'auto', maxHeight: '600px', objectFit: 'cover', boxShadow: '0 20px 60px rgba(0,0,0,0.1)' }} />
                            </motion.div>
                        ) : (
                            <div style={{ width: '100%', height: '500px', background: '#f5f5f5', marginBottom: '2rem', borderRadius: '12px' }} />
                        )}
                        <div className="project-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                            {[project.galleryImage1, project.galleryImage2].map((img, i) => (
                                img ? (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.6, delay: i * 0.1 }}
                                    >
                                        <img src={img} alt={`${project.title} Gallery ${i + 1}`} style={{ width: '100%', height: '400px', objectFit: 'cover', boxShadow: '0 10px 40px rgba(0,0,0,0.08)' }} />
                                    </motion.div>
                                ) : (
                                    <div key={i} style={{ width: '100%', height: '400px', background: '#eee', borderRadius: '8px' }} />
                                )
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Next Project Nav */}
            <section style={{ borderTop: '1px solid #eee', background: '#fff' }}>
                <Link href={`/projects/${nextProject.id}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
                    <div className="container" style={{ padding: '100px 0', textAlign: 'center', cursor: 'pointer' }}>
                        <span style={{ textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.8rem', opacity: 0.5 }}>Next Project</span>
                        <h2 className="next-project-title" style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', marginTop: '1rem', transition: 'color 0.3s ease' }}>
                            {nextProject.title}
                        </h2>
                    </div>
                </Link>
            </section>

            <EndCTA />
        </main>
    );
};

export default ProjectDetail;
