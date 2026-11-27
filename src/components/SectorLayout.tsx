"use client";

import Header from './Header';
import EndCTA from './sections/EndCTA';
import { motion } from 'framer-motion';

interface SectorLayoutProps {
    title: string;
    subtitle: string;
    description: string;
    image: string;
}

const SectorLayout = ({ title, subtitle, description, image }: SectorLayoutProps) => {
    return (
        <main>
            {/* Background Grid Lines */}
            <div className="grid-bg">
                <div className="grid-line" />
                <div className="grid-line" />
                <div className="grid-line" />
                <div className="grid-line" />
            </div>

            <Header variant="dark" />

            <section className="section" style={{ background: '#fff', paddingTop: '160px', minHeight: '100vh' }}>
                <div className="container">
                    <div style={{ maxWidth: '900px', marginBottom: '4rem' }}>
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <span style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.2rem', textTransform: 'uppercase' }}>
                                Sector / {subtitle}
                            </span>
                            <h1 style={{ fontSize: 'clamp(3rem, 10vw, 5.5rem)', marginTop: '1.5rem', lineHeight: 1.05, letterSpacing: '-0.02em' }}>
                                {title}
                            </h1>
                            <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginTop: '2.5rem', lineHeight: 1.6, maxWidth: '700px' }}>
                                {description}
                            </p>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
                        animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                        style={{
                            width: '100%',
                            aspectRatio: '21/9',
                            borderRadius: '4px',
                            overflow: 'hidden',
                            marginBottom: '6rem',
                            background: '#f0f0f0'
                        }}
                    >
                        <img
                            src={image}
                            alt={title}
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                scale: 1.1
                            }}
                        />
                    </motion.div>

                    {/* Expertise / Services Section */}
                    <div style={{ marginBottom: '8rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem', gap: '2rem', flexWrap: 'wrap' }}>
                            <div style={{ maxWidth: '600px' }}>
                                <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', lineHeight: 1.1 }}>Our Expertise in {title}</h2>
                            </div>
                            <div style={{ paddingBottom: '0.5rem' }}>
                                <p style={{ fontSize: '0.9rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                                    Tailored Solutions
                                </p>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '1px', background: 'rgba(0,0,0,0.1)', border: '1px solid rgba(0,0,0,0.1)' }}>
                            <motion.div
                                whileHover={{ background: '#f9f9f9' }}
                                style={{ padding: '4rem 3rem', background: '#fff', transition: 'background 0.3s ease' }}
                            >
                                <span style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '0.8rem', display: 'block', marginBottom: '1.5rem' }}>01</span>
                                <h3 style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>Coming Soon</h3>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.6 }}>
                                    We are currently refining our specialized service offerings for the {title.toLowerCase()} sector. Check back soon for detailed insights into how we drive growth in this industry.
                                </p>
                            </motion.div>

                            <motion.div
                                whileHover={{ background: '#f9f9f9' }}
                                style={{ padding: '4rem 3rem', background: '#fff', transition: 'background 0.3s ease' }}
                            >
                                <span style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '0.8rem', display: 'block', marginBottom: '1.5rem' }}>02</span>
                                <h3 style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>Strategic Growth</h3>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.6 }}>
                                    Our approach combines deep industry knowledge with cutting-edge digital strategies to ensure your business stays ahead of the curve.
                                </p>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            <EndCTA />
        </main>
    );
};

export default SectorLayout;
