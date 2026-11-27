"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';

const Hero = () => {
    const brands = ["META", "AIRBNB", "STRIPE", "NOTION", "SQUARE"];

    return (
        <section id="hero" style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
            backgroundColor: '#fff',
            textAlign: 'center'
        }}>
            <div className="container" style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 2,
                paddingTop: '60px' // Space for header
            }}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    style={{ maxWidth: '900px' }}
                >
                    <h1 style={{
                        fontSize: 'clamp(2.5rem, 7vw, 5rem)',
                        lineHeight: 1,
                        marginBottom: '2rem',
                        letterSpacing: '-0.02em',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        color: '#141412'
                    }}>
                        Elevating <br />
                        Digital <br />
                        <span style={{ color: 'var(--accent)' }}>Experiences.</span>
                    </h1>

                    <p style={{
                        fontSize: 'clamp(0.95rem, 1.3vw, 1.15rem)',
                        lineHeight: 1.6,
                        color: 'var(--text-secondary)',
                        marginBottom: '3rem',
                        maxWidth: '600px',
                        marginInline: 'auto'
                    }}>
                        Evecture Studio is a global design boutique building high-end interfaces and legendary brand identities for those who refuse to be ordinary.
                    </p>


                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link href="/project-enquiry" className="btn btn-dark" style={{ padding: '0.8rem 2.2rem' }}>Start a Project</Link>
                        <Link href="/projects" className="btn" style={{ padding: '0.8rem 2.2rem' }}>Our Portfolio</Link>
                    </div>
                </motion.div>
            </div>

            {/* Collaborating With Section - Positioned at bottom */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="brands-footer"
                style={{
                    position: 'absolute',
                    bottom: '0',
                    width: '100%',
                    paddingBottom: '40px',
                    overflow: 'hidden'
                }}
            >
                <div className="container" style={{ borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '40px' }}>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                        <div style={{ width: '100%', overflow: 'hidden', maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}>
                            <motion.div
                                animate={{ x: [0, -1000] }}
                                transition={{
                                    duration: 30,
                                    repeat: Infinity,
                                    ease: "linear"
                                }}
                                style={{
                                    display: 'flex',
                                    gap: 'clamp(2rem, 8vw, 6rem)',
                                    alignItems: 'center',
                                    width: 'max-content'
                                }}
                            >
                                {[...brands, ...brands, ...brands, ...brands].map((brand, i) => (
                                    <span
                                        key={`${brand}-${i}`}
                                        style={{
                                            fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)',
                                            fontWeight: 700,
                                            opacity: 0.25,
                                            letterSpacing: '0.15em',
                                            whiteSpace: 'nowrap'
                                        }}
                                    >
                                        {brand}
                                    </span>
                                ))}
                            </motion.div>
                        </div>
                    </div>
                </div>
            </motion.div>

            <style>{`
                #hero h1 {
                    font-family: var(--font-serif);
                }
                @media (max-width: 991px) {
                    #hero {
                        padding: 80px 0;
                        min-height: auto;
                    }
                    #hero .container {
                        padding-top: 40px !important;
                    }
                }
                @media (max-width: 768px) {
                    #hero h1 {
                        font-size: clamp(2.5rem, 12vw, 4rem) !important;
                        line-height: 1.1 !important;
                        margin-bottom: 1.5rem !important;
                    }
                    #hero p {
                        font-size: 1rem !important;
                        margin-bottom: 2rem !important;
                        padding: 0 10px;
                    }
                    .brands-footer {
                        position: relative !important;
                        margin-top: 60px !important;
                        padding-bottom: 40px !important;
                    }
                }
            `}</style>

        </section>
    );
};

export default Hero;
