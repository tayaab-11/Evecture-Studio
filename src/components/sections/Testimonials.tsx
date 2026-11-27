"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
    {
        quote: "Working with Evecture was a transformative experience for our brand. Their attention to detail and creative vision is unmatched.",
        author: "James Wilson",
        role: "CEO, TechNova"
    },
    {
        quote: "They turned our complex requirements into a beautifully simple and effective digital product. Highly recommended.",
        author: "Sarah Chen",
        role: "Product Lead, Aura"
    },
    {
        quote: "The attention to detail and unique perspective they bring is refreshing. They helped us stand out in a crowded market.",
        author: "Mark Thompson",
        role: "Founder, Zenith"
    },
    {
        quote: "Evecture didn't just design a site; they built a brand identity that perfectly captures our mission. Truly world-class.",
        author: "Elena Rodriguez",
        role: "Marketing Director, Lumina"
    },
    {
        quote: "Professional, efficient, and incredibly creative. They surpassed our expectations at every stage of the project.",
        author: "David Park",
        role: "CTO, NextStream"
    },
    {
        quote: "Their process is seamless and the results are consistently top-tier. A dedicated team of visionary designers.",
        author: "Sophia Lee",
        role: "Design Lead, Flow"
    }
];

const Testimonials = () => {
    const [index, setIndex] = useState(0);
    const [direction, setDirection] = useState(0);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 900);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const step = isMobile ? 1 : 2;

    const nextStep = () => {
        setDirection(1);
        setIndex((prev) => (prev + step) % testimonials.length);
    };

    const prevStep = () => {
        setDirection(-1);
        setIndex((prev) => (prev - step + testimonials.length) % testimonials.length);
    };

    // Auto-change every 6 seconds
    useEffect(() => {
        const interval = setInterval(nextStep, 6000);
        return () => clearInterval(interval);
    }, [isMobile]); // Re-run if mobile state changes to ensure correct step

    const currentlyVisible = isMobile
        ? [testimonials[index]]
        : [testimonials[index], testimonials[(index + 1) % testimonials.length]];

    const variants: any = {
        enter: (direction: number) => ({
            x: direction > 0 ? 40 : -40,
            opacity: 0,
            transition: { duration: 0.4 }
        }),
        center: {
            x: 0,
            opacity: 1,
            transition: {
                duration: 0.6,
                ease: [0.25, 1, 0.5, 1]
            }
        },
        exit: (direction: number) => ({
            x: direction < 0 ? 40 : -40,
            opacity: 0,
            transition: { duration: 0.4 }
        })
    };

    return (
        <section className="section dark-section">
            <div className="container">
                <div style={{ marginBottom: '5rem', maxWidth: '800px' }}>
                    <span style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.2rem', textTransform: 'uppercase', display: 'block', marginBottom: '1rem' }}>
                        06 / Testimonials
                    </span>
                    <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', lineHeight: 1.1, marginBottom: '2rem' }}>
                        Client <span style={{ opacity: 0.5 }}>Stories</span>
                    </h2>
                </div>

                <div style={{ position: 'relative', minHeight: '400px' }}>
                    <AnimatePresence mode="wait" initial={false} custom={direction}>
                        <motion.div
                            key={index}
                            custom={direction}
                            variants={variants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            style={{
                                display: 'grid',
                                gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
                                gap: '2rem',
                                width: '100%',
                                willChange: 'transform, opacity' // Hardware acceleration
                            }}
                            className="testimonials-grid"
                        >
                            {currentlyVisible.map((item, i) => (
                                <div
                                    key={`${index}-${i}`}
                                    style={{
                                        background: 'rgba(255,255,255,0.02)',
                                        border: '1px solid rgba(255,255,255,0.05)',
                                        padding: 'clamp(2rem, 4vw, 3rem)',
                                        backdropFilter: 'blur(10px)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        minHeight: '320px'
                                    }}
                                >
                                    <div style={{ marginBottom: '2rem', color: 'var(--accent)', fontSize: '2.5rem', fontFamily: 'serif', opacity: 0.3 }}>
                                        “
                                    </div>

                                    <p style={{
                                        fontSize: 'clamp(0.95rem, 1.5vw, 1.15rem)',
                                        lineHeight: 1.6,
                                        fontWeight: 300,
                                        color: '#fff',
                                        marginBottom: '2rem',
                                        flexGrow: 1,
                                        fontFamily: 'var(--font-serif)'
                                    }}>
                                        {item.quote}
                                    </p>

                                    <div>
                                        <div style={{ width: '30px', height: '2px', background: 'var(--accent)', marginBottom: '1rem', opacity: 0.5 }} />
                                        <h4 style={{ fontSize: '1rem', fontWeight: 700, margin: 0 }}>
                                            {item.author}
                                        </h4>
                                        <p style={{ fontSize: '0.75rem', opacity: 0.4, marginTop: '4px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                                            {item.role}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Buttons */}
                    <div style={{
                        display: 'flex',
                        gap: '1rem',
                        marginTop: '3rem',
                        justifyContent: 'flex-start'
                    }}>
                        <button
                            onClick={prevStep}
                            style={{
                                width: '45px',
                                height: '45px',
                                border: '1px solid rgba(255,255,255,0.1)',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                transition: 'all 0.3s ease',
                                background: 'transparent',
                                color: '#fff',
                                cursor: 'pointer'
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--accent)')}
                            onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)')}
                        >
                            ←
                        </button>
                        <button
                            onClick={nextStep}
                            style={{
                                width: '45px',
                                height: '45px',
                                border: '1px solid rgba(255,255,255,0.1)',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                transition: 'all 0.3s ease',
                                background: 'transparent',
                                color: '#fff',
                                cursor: 'pointer'
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--accent)')}
                            onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)')}
                        >
                            →
                        </button>
                    </div>
                </div>

                {/* Progress Indicators */}
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '2rem' }}>
                    {Array.from({ length: Math.ceil(testimonials.length / step) }).map((_, i) => (
                        <div
                            key={i}
                            style={{
                                width: '30px',
                                height: '2px',
                                background: Math.floor(index / step) === i ? 'var(--accent)' : 'rgba(255,255,255,0.1)',
                                transition: 'all 0.5s ease'
                            }}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};


export default Testimonials;
