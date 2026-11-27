"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ScrollToTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        const scrollDuration = 600; // Duration in milliseconds
        const scrollStep = -window.scrollY / (scrollDuration / 15);

        const scrollInterval = setInterval(() => {
            if (window.scrollY !== 0) {
                window.scrollBy(0, scrollStep);
            } else {
                clearInterval(scrollInterval);
            }
        }, 15);
    };

    return (
        <>
            <AnimatePresence>
                {isVisible && (
                    <motion.button
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ duration: 0.3 }}
                        onClick={scrollToTop}
                        style={{
                            position: 'fixed',
                            bottom: '40px',
                            right: '40px',
                            width: '48px',
                            height: '48px',
                            borderRadius: '0',
                            background: 'var(--bg-primary)',
                            border: '1px solid var(--text-primary)',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            zIndex: 999,
                            transition: 'all 0.3s ease',
                            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)'
                        }}
                        whileHover={{
                            scale: 1.05,
                            background: 'var(--accent)',
                            boxShadow: '0 6px 20px rgba(0, 0, 0, 0.12)'
                        }}
                        whileTap={{ scale: 0.95 }}
                        className="scroll-to-top-btn"
                    >
                        <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <polyline points="18 15 12 9 6 15"></polyline>
                        </svg>
                    </motion.button>
                )}
            </AnimatePresence>
            <style>{`
            .scroll-to-top-btn svg {
                color: var(--text-primary);
                transition: color 0.3s ease;
            }
            .scroll-to-top-btn:hover svg {
                color: #fff;
            }
            @media (max-width: 768px) {
                .scroll-to-top-btn {
                    bottom: 20px !important;
                    right: 20px !important;
                    width: 48px !important;
                    height: 48px !important;
                }
            }
        `}</style>
        </>
    );
};

export default ScrollToTop;
