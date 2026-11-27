"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader = () => {
    const [loading, setLoading] = useState(true);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        let interval: any;
        const startTime = Date.now();
        const duration = 2500; // 2.5 seconds total minimum

        const update = () => {
            const elapsed = Date.now() - startTime;
            const targetProgress = Math.min((elapsed / duration) * 100, 100);

            // Add some "jitter" for a more organic feel
            const jitter = Math.random() * 5;
            const currentProgress = Math.min(targetProgress + jitter, 100);

            setProgress(currentProgress);

            if (elapsed >= duration && currentProgress >= 100) {
                clearInterval(interval);
                setTimeout(() => setLoading(false), 500);
            }
        };

        interval = setInterval(update, 50);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (loading) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [loading]);

    const words = "EVECTURE STUDIO".split("");

    // Animation Variants
    const containerVars: any = {
        initial: { opacity: 1 },
        exit: {
            y: "-100%",
            transition: {
                duration: 0.8,
                ease: [0.76, 0, 0.24, 1],
                when: "afterChildren"
            }
        }
    };

    const logoVars: any = {
        initial: { y: 20, opacity: 0 },
        animate: (i: number) => ({
            y: 0,
            opacity: 1,
            transition: {
                duration: 1,
                delay: 0.1 + (i * 0.04),
                ease: [0.215, 0.61, 0.355, 1]
            }
        }),
        exit: {
            y: -20,
            opacity: 0,
            transition: { duration: 0.5, ease: "easeIn" }
        }
    };

    return (
        <AnimatePresence>
            {loading && (
                <motion.div
                    variants={containerVars}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100vh',
                        background: '#0a0a0a',
                        zIndex: 9999,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        color: '#fff',
                        overflow: 'hidden'
                    }}
                >
                    {/* Content Wrapper */}
                    <div style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
                        <div style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'center', gap: '8px' }}>
                            {words.map((char, i) => (
                                <motion.span
                                    key={i}
                                    custom={i}
                                    variants={logoVars}
                                    initial="initial"
                                    animate="animate"
                                    style={{
                                        fontSize: '1.4rem',
                                        fontWeight: 600,
                                        fontFamily: 'var(--font-serif)',
                                        letterSpacing: '-0.2em',
                                        display: 'inline-block',
                                        color: '#fff',
                                        textShadow: '0 0 20px rgba(255,255,255,0.05)'
                                    }}
                                >
                                    {char}
                                </motion.span>
                            ))}
                        </div>

                        {/* Progress Bar Container */}
                        <div style={{ width: '280px', height: '1px', background: 'rgba(255,255,255,0.05)', position: 'relative', overflow: 'hidden', margin: '0 auto' }}>
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{ ease: "linear", duration: 0.1 }}
                                style={{
                                    height: '100%',
                                    background: 'var(--accent)',
                                    boxShadow: '0 0 10px var(--accent)'
                                }}
                            />
                        </div>

                        {/* Status Message */}
                        <div style={{ height: '20px', marginTop: '1.5rem' }}>
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={progress < 30 ? "init" : progress < 70 ? "load" : "final"}
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 0.2, y: 0 }}
                                    exit={{ opacity: 0, y: -5 }}
                                    style={{
                                        fontSize: '0.6rem',
                                        letterSpacing: '0.6em',
                                        textTransform: 'uppercase',
                                        fontWeight: 400
                                    }}
                                >
                                    {progress < 30 ? "Initializing" : progress < 70 ? "Crafting Experience" : "Finalizing"}
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Numerical Counter */}
                    <div
                        style={{
                            position: 'absolute',
                            bottom: '40px',
                            right: '60px',
                            fontFamily: 'var(--font-serif)',
                            fontSize: '6rem',
                            fontWeight: 200,
                            opacity: 0.02,
                            userSelect: 'none',
                            lineHeight: 1
                        }}
                    >
                        {Math.floor(progress).toString().padStart(3, '0')}
                    </div>

                    {/* Decorative Elements */}
                    <div style={{ position: 'absolute', top: '40px', left: '40px', width: '40px', height: '1px', background: 'rgba(255,255,255,0.05)' }} />
                    <div style={{ position: 'absolute', top: '40px', left: '40px', width: '1px', height: '40px', background: 'rgba(255,255,255,0.05)' }} />
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Preloader;

