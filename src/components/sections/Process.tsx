"use client";

import { motion } from 'framer-motion';

const steps = [
    {
        title: 'Discovery',
        desc: 'We dive deep into your brand, goals, and audience to uncover the core essence of the project.'
    },
    {
        title: 'Strategy',
        desc: 'Creating a roadmap that aligns design decisions with business objectives.'
    },
    {
        title: 'Execution',
        desc: 'The magic happens. High-fidelity designs and prototypes brought to life with precision.'
    },
    {
        title: 'Delivery',
        desc: 'Final handoff of assets and support in launching your new digital identity.'
    }
];

const Process = () => {
    return (
        <section id="process" className="section" style={{ background: '#fcfcfc' }}>
            <div className="container">
                <div style={{ marginBottom: '5rem' }}>
                    <span style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.2rem', textTransform: 'uppercase' }}>
                        04 / Our Process
                    </span>
                    <h2 style={{ fontSize: 'clamp(2rem, 5vw, 2.8rem)', marginTop: '1rem' }}>How we work</h2>
                </div>

                <div className="process-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem' }}>
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            style={{ position: 'relative' }}
                        >
                            <div style={{
                                fontSize: 'clamp(2.5rem, 8vw, 3.5rem)',
                                fontWeight: 800,
                                opacity: 0.1,
                                fontFamily: 'var(--font-serif)',
                                position: 'absolute',
                                top: '-20px',
                                left: '-10px'
                            }}>
                                0{index + 1}
                            </div>
                            <div style={{ position: 'relative', zIndex: 1, paddingTop: '1rem' }}>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', textTransform: 'uppercase' }}>{step.title}</h3>
                                <p style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>{step.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
            <style>{`
                @media (max-width: 576px) {
                    .process-grid {
                        grid-template-columns: 1fr !important;
                        gap: 4rem !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default Process;
