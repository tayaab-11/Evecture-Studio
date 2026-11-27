"use client";

import { motion } from 'framer-motion';
import { Palette, Layers, Monitor, ShoppingBag } from 'lucide-react';

const services = [
    {
        icon: <Palette size={28} strokeWidth={1.2} />,
        title: 'Branding',
        desc: 'Visual systems that define how you look and speak across every touchpoint.'
    },
    {
        icon: <Monitor size={28} strokeWidth={1.2} />,
        title: 'Websites',
        desc: 'Strategic sites with clear messaging and intuitive layouts that drive action.'
    },
    {
        icon: <ShoppingBag size={28} strokeWidth={1.2} />,
        title: 'E-commerce',
        desc: 'Fast, user-friendly shopping experiences optimized for maximum conversion.'
    },
    {
        icon: <Layers size={28} strokeWidth={1.2} />,
        title: 'UI / UX Design',
        desc: 'Focusing on structure and flow to ensure products are functional and enjoyable.'
    }
];

const Services = () => {
    return (
        <section id="services" className="section dark-section" style={{ background: '#0a0a0a' }}>
            <div className="container" style={{ position: 'relative' }}>
                <div style={{ marginBottom: '5rem', maxWidth: '800px' }}>
                    <span style={{
                        color: 'var(--accent)',
                        fontWeight: 700,
                        fontSize: '0.8rem',
                        letterSpacing: '0.2rem',
                        textTransform: 'uppercase',
                        display: 'block',
                        marginBottom: '1rem'
                    }}>
                        02 / Our Expertise
                    </span>
                    <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.4rem)', lineHeight: 1.2, color: '#fff' }}>
                        Turning Ideas Into <span style={{ opacity: 0.5 }}>Impact.</span>
                    </h2>
                </div>

                <div className="services-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: '1px',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.05)'
                }}>
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="service-card"
                            style={{
                                background: '#0a0a0a',
                                padding: '3.5rem 2.5rem',
                                position: 'relative',
                                height: '100%',
                                display: 'flex',
                                flexDirection: 'column',
                                cursor: 'default'
                            }}
                        >
                            {/* Card Header: Icon + Number */}
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '3rem' }}>
                                <div className="service-icon" style={{
                                    color: 'var(--accent)',
                                    transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
                                }}>
                                    {service.icon}
                                </div>
                                <span style={{
                                    fontSize: '0.75rem',
                                    fontFamily: 'monospace',
                                    opacity: 0.2,
                                    fontWeight: 700,
                                    color: '#fff'
                                }}>
                                    0{index + 1}
                                </span>
                            </div>

                            <div style={{ flexGrow: 1 }}>
                                <h3 style={{
                                    fontSize: '1.4rem',
                                    color: '#fff',
                                    marginBottom: '1.25rem',
                                    fontWeight: 600,
                                    letterSpacing: '-0.01em',
                                    textTransform: 'none'
                                }}>
                                    {service.title}
                                </h3>
                                <p style={{
                                    fontSize: '0.9rem',
                                    lineHeight: 1.7,
                                    color: 'rgba(255,255,255,0.4)',
                                    marginBottom: '0'
                                }}>
                                    {service.desc}
                                </p>
                            </div>

                            {/* Hover accent decoration */}
                            <div className="card-accent" style={{
                                position: 'absolute',
                                bottom: 0,
                                left: 0,
                                width: '100%',
                                height: '2px',
                                background: 'var(--accent)',
                                transform: 'scaleX(0)',
                                transformOrigin: 'left',
                                transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
                            }} />
                        </motion.div>
                    ))}
                </div>
            </div>

            <style>{`
                .service-card {
                    transition: background 0.4s ease;
                }
                .service-card:hover {
                    background: #0f0f0f !important;
                }
                .service-card:hover .service-icon {
                    transform: translateY(-5px) scale(1.1);
                }
                .service-card:hover .card-accent {
                    transform: scaleX(1);
                }
                @media (max-width: 1024px) {
                    .services-grid {
                        grid-template-columns: repeat(2, 1fr) !important;
                    }
                }
                @media (max-width: 600px) {
                    .services-grid {
                        grid-template-columns: 1fr !important;
                    }
                    .service-card {
                        padding: 3rem 2rem !important;
                    }
                }
            `}</style>
        </section>
    );
};


export default Services;
