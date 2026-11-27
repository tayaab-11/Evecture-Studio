"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Home } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';

const NotFound: React.FC = () => {
    const router = useRouter();

    return (
        <main style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
            backgroundColor: '#fff',
            textAlign: 'center',
            overflow: 'hidden'
        }}>
            {/* Background Grid Lines - Matching Home.tsx */}
            <div className="grid-bg">
                <div className="grid-line" />
                <div className="grid-line" />
                <div className="grid-line" />
                <div className="grid-line" />
            </div>

            <Header variant="dark" />

            <div className="container" style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 2,
                padding: '100px 20px'
            }}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    style={{ maxWidth: '900px', width: '100%' }}
                >
                    {/* Large 404 Background Text */}
                    <div style={{ position: 'relative', marginBottom: '2rem' }}>
                        <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.03 }}
                            transition={{ duration: 1.5 }}
                            style={{
                                position: 'absolute',
                                inset: 0,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: 'clamp(10rem, 25vw, 20rem)',
                                fontWeight: 800,
                                fontFamily: 'var(--font-serif)',
                                lineHeight: 1,
                                letterSpacing: '-0.05em',
                                color: '#141412',
                                pointerEvents: 'none',
                                zIndex: -1
                            }}
                        >
                            404
                        </motion.span>

                        <h1 style={{
                            fontSize: 'clamp(2.5rem, 8vw, 5.5rem)',
                            lineHeight: 1,
                            fontWeight: 700,
                            fontFamily: 'var(--font-serif)',
                            textTransform: 'uppercase',
                            color: '#141412',
                            margin: 0
                        }}>
                            Page <br />
                            <span style={{ color: 'var(--accent)' }}>Missing.</span>
                        </h1>
                    </div>

                    <p style={{
                        fontSize: 'clamp(1rem, 1.5vw, 1.25rem)',
                        lineHeight: 1.6,
                        color: 'var(--text-secondary)',
                        marginBottom: '3.5rem',
                        maxWidth: '550px',
                        marginLeft: 'auto',
                        marginRight: 'auto'
                    }}>
                        The digital path you were following seems to have vanished.
                        Let's get you back to the studio floor.
                    </p>

                    {/* Action Buttons */}
                    <div style={{
                        display: 'flex',
                        gap: '1.5rem',
                        justifyContent: 'center',
                        flexWrap: 'wrap'
                    }}>
                        <button
                            onClick={() => router.back()}
                            className="btn"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                padding: '0.8rem 2.2rem'
                            }}
                        >
                            <ArrowLeft size={18} />
                            Return
                        </button>

                        <Link href="/" style={{ textDecoration: 'none' }}>
                            <button
                                className="btn btn-dark"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    padding: '0.8rem 2.2rem'
                                }}
                            >
                                <Home size={18} />
                                Go Home
                            </button>
                        </Link>
                    </div>

                    {/* Quick navigation links */}
                    <div style={{
                        marginTop: '5rem',
                        paddingTop: '2.5rem',
                        borderTop: '1px solid rgba(0,0,0,0.05)',
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                        gap: 'clamp(1.5rem, 4vw, 3rem)'
                    }}>
                        {[
                            { name: 'Portfolio', path: '/projects' },
                            { name: 'Our Blog', path: '/blog' },
                            { name: 'Start Project', path: '/project-enquiry' },
                            { name: 'Contact Us', path: '/contact' }
                        ].map((link) => (
                            <Link
                                key={link.name}
                                href={link.path}
                                style={{
                                    fontSize: '0.7rem',
                                    fontWeight: 700,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.15em',
                                    color: 'rgba(20, 20, 18, 0.4)',
                                    textDecoration: 'none',
                                    transition: 'color 0.3s ease'
                                }}
                                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
                                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(20, 20, 18, 0.4)')}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Decorative Element */}
            <motion.div
                animate={{
                    y: [0, -20, 0],
                    rotate: [0, 5, 0]
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                style={{
                    position: 'absolute',
                    top: '20%',
                    right: '-5%',
                    width: '300px',
                    height: '300px',
                    border: '1px solid rgba(0,0,0,0.03)',
                    borderRadius: '50%',
                    pointerEvents: 'none',
                    zIndex: 1
                }}
            />
        </main>
    );
};

export default NotFound;
