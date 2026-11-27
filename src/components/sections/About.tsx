"use client";

import { motion } from 'framer-motion';
import aboutImg from '../../assets/images/about.png';

const About = () => {
    return (
        <section id="about" className="section" style={{ background: '#fff' }}>
            <div className="container">
                {/* Section Header */}
                <div style={{ marginBottom: '4rem', maxWidth: '800px' }}>
                    <span style={{
                        color: 'var(--accent)',
                        fontWeight: 700,
                        fontSize: '0.8rem',
                        letterSpacing: '0.2rem',
                        textTransform: 'uppercase',
                        display: 'block',
                        marginBottom: '1rem'
                    }}>
                        01 / About Studio
                    </span>
                    <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.4rem)', lineHeight: 1.2, marginBottom: '2rem', color: 'var(--text-primary)' }}>
                        Defining Digital <span style={{ opacity: 0.5 }}>Excellence.</span>
                    </h2>
                </div>

                <div className="about-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 0.8fr)',
                    gap: '4.5rem',
                    alignItems: 'start'
                }}>
                    <div style={{ position: 'relative' }}>
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            style={{
                                width: '100%',
                                aspectRatio: '16/10',
                                overflow: 'hidden',
                                background: '#f5f5f5'
                            }}
                        >
                            <img
                                src={aboutImg.src}
                                alt="Evecture Studio Office"
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    filter: 'grayscale(100%) brightness(0.9)',
                                    transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)'
                                }}
                                className="about-image"
                            />
                        </motion.div>
                        {/* Decorative background element */}
                        <div style={{
                            position: 'absolute',
                            top: '-20px',
                            right: '-20px',
                            width: '100px',
                            height: '100px',
                            border: '1px solid var(--accent)',
                            zIndex: -1,
                            opacity: 0.2
                        }}></div>
                    </div>

                    <div style={{ paddingTop: '1rem' }}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                        >
                            <p style={{
                                fontSize: 'clamp(1rem, 1.5vw, 1.15rem)',
                                color: 'var(--text-primary)',
                                fontWeight: 500,
                                marginBottom: '2rem',
                                lineHeight: 1.5,
                                letterSpacing: '-0.01em'
                            }}>
                                At Evecture Studio, we fuse strategy with high-end design. We believe digital experiences should look exceptional and work relentlessly for your business.
                            </p>
                            <p style={{
                                fontSize: '0.9rem',
                                color: 'var(--text-secondary)',
                                lineHeight: 1.8,
                                marginBottom: '2.5rem'
                            }}>
                                We partner with ambitious businesses that want more than surface-level design. Our work is built to build trust, drive action, and scale with growth—ensuring your brand doesn't just exist, but dominates.
                            </p>
                        </motion.div>

                        <div className="stats-grid" style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(3, 1fr)',
                            gap: '1rem',
                            borderTop: '1px solid rgba(0,0,0,0.08)',
                            paddingTop: '2.5rem'
                        }}>
                            <div>
                                <h4 style={{ marginBottom: '0.5rem', fontSize: '1.1rem', fontWeight: 900, color: 'var(--accent)' }}>4–6wk</h4>
                                <p style={{ fontSize: '0.6rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.5 }}>Project Cycle</p>
                            </div>
                            <div>
                                <h4 style={{ marginBottom: '0.5rem', fontSize: '1.1rem', fontWeight: 900, color: 'var(--accent)' }}>3 Step</h4>
                                <p style={{ fontSize: '0.6rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.5 }}>Proven Process</p>
                            </div>
                            <div>
                                <h4 style={{ marginBottom: '0.5rem', fontSize: '1.1rem', fontWeight: 900, color: 'var(--accent)' }}>100%</h4>
                                <p style={{ fontSize: '0.6rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.5 }}>Bespoke Build</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <style>{`
                .about-image:hover {
                    filter: grayscale(0%) brightness(1) !important;
                    transform: scale(1.05);
                }
                @media (max-width: 991px) {
                    .about-grid {
                        grid-template-columns: 1fr !important;
                        gap: 4rem !important;
                    }
                    .stats-grid {
                        grid-template-columns: repeat(3, 1fr) !important;
                    }
                }
                @media (max-width: 600px) {
                    .stats-grid {
                        grid-template-columns: 1fr !important;
                        gap: 2rem !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default About;

