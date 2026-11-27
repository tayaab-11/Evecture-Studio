"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useScrollPosition } from '../hooks/useScrollPosition';
import { useHashNavigation } from '../hooks/useHashNavigation';

interface HeaderProps {
    variant?: 'light' | 'dark';
}

const Header = ({ variant = 'dark' }: HeaderProps) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const pathname = usePathname();
    const isScrolled = useScrollPosition(30);
    const { scrollToHash } = useHashNavigation();

    // Prevent body scroll when menu is open
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isMenuOpen]);

    // Only these links are shown on Desktop Header
    const desktopNavLinks = [
        { name: 'Services', href: '/services' },
        { name: 'Industries', href: '/industries' },
        { name: 'Showcase', href: '/projects' },
        { name: 'Blog', href: '/blog' },
    ];

    const handleHashClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
        const scrolled = scrollToHash(e, hash);
        if (scrolled) {
            setIsMenuOpen(false);
        }
    };


    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.165, 0.84, 0.44, 1] }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                zIndex: 1001, // Higher than menu overlay
                transition: 'all 0.5s cubic-bezier(0.165, 0.84, 0.44, 1)',
                backgroundColor: isMenuOpen ? 'transparent' : (isScrolled ? 'rgba(255, 255, 255, 0.95)' : 'transparent'),
                backdropFilter: isMenuOpen ? 'none' : (isScrolled ? 'blur(10px)' : 'none'),
                WebkitBackdropFilter: isMenuOpen ? 'none' : (isScrolled ? 'blur(10px)' : 'none'),
                borderBottom: isMenuOpen ? 'none' : (isScrolled ? '1px solid rgba(0, 0, 0, 0.05)' : 'none'),
                paddingTop: isScrolled ? '15px' : '30px',
                paddingBottom: isScrolled ? '15px' : '30px',
                color: isMenuOpen ? '#fff' : (isScrolled ? '#141412' : (variant === 'light' ? '#fff' : '#141412')),
                pointerEvents: 'none' // We'll re-enable on children so clicks pass through the background
            }}
        >
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', pointerEvents: 'auto' }}>
                {/* Logo */}
                <Link
                    href="/"
                    onClick={(e) => {
                        if (pathname === '/') {
                            e.preventDefault();
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                            setIsMenuOpen(false);
                        }
                    }}
                    className="logo"
                    style={{
                        fontSize: '1.25rem',
                        fontWeight: 900,
                        fontFamily: 'var(--font-serif)',
                        letterSpacing: '-0.05em',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        textDecoration: 'none',
                        color: 'inherit',
                        zIndex: 1002
                    }}
                >
                    <img
                        src="/favicon/apple-touch-icon.png"
                        alt="EVECTURE logo"
                        style={{ width: '32px', height: '32px', objectFit: 'contain' }}
                    />
                    EVECTURE<span style={{ fontWeight: 300, opacity: 0.6 }}>STUDIO</span>
                </Link>

                {/* Navbar Content Wrapper */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '3rem' }}>
                    {/* Desktop Navigation */}
                    <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '3rem', opacity: isMenuOpen ? 0 : 1, pointerEvents: isMenuOpen ? 'none' : 'auto', transition: 'opacity 0.3s' }}>
                        <div style={{ display: 'flex', gap: '2.5rem' }}>
                            {desktopNavLinks.map((link) => {
                                const isRoute = link.href.startsWith('/');
                                return (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        style={{
                                            fontSize: '0.75rem',
                                            fontWeight: 700,
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.15em',
                                            position: 'relative',
                                            padding: '0.5rem 0',
                                            textDecoration: 'none',
                                            color: 'inherit'
                                        }}
                                        className="nav-item"
                                    >
                                        {link.name}
                                        <motion.div className="nav-line" style={{ position: 'absolute', bottom: 0, left: 0, width: 0, height: '1px', background: isScrolled ? 'var(--text-primary)' : (variant === 'light' ? '#fff' : 'var(--text-primary)') }} />
                                    </Link>
                                );
                            })}
                        </div>
                        <Link
                            href="/contact"
                            className={`btn ${isScrolled ? 'btn-dark' : (variant === 'light' ? 'btn-light' : 'btn-dark')}`}
                            style={{ textDecoration: 'none' }}
                        >
                            Let's Talk
                        </Link>
                    </div>

                    {/* Mobile Menu Toggle (Always Visible Now) */}
                    <button
                        className="mobile-toggle"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle Menu"
                        style={{
                            zIndex: 1002,
                            background: 'none',
                            border: 'none',
                            padding: '10px 0 10px 10px',
                            cursor: 'pointer',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            pointerEvents: 'auto',
                            color: isMenuOpen ? '#fff' : (isScrolled ? '#141412' : (variant === 'light' ? '#fff' : '#141412'))
                        }}
                    >
                        <div style={{ width: '25px', height: '2px', background: 'currentColor', marginBottom: '6px', transform: isMenuOpen ? 'rotate(45deg) translate(5px, 6px)' : 'none', transition: '0.3s' }}></div>
                        <div style={{ width: '25px', height: '2px', background: 'currentColor', marginBottom: '6px', opacity: isMenuOpen ? 0 : 1, transition: '0.3s' }}></div>
                        <div style={{ width: '25px', height: '2px', background: 'currentColor', transform: isMenuOpen ? 'rotate(-45deg) translate(5px, -6px)' : 'none', transition: '0.3s' }}></div>
                    </button>
                </div>

                {/* Fullscreen Overlay Menu */}
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            initial={{ y: '-100%' }}
                            animate={{ y: 0 }}
                            exit={{ y: '-100%', opacity: 0 }}
                            transition={{ duration: 0.8, ease: [0.165, 0.84, 0.44, 1] }}
                            style={{
                                position: 'fixed',
                                top: 0,
                                left: 0,
                                width: '100vw',
                                height: '100vh',
                                zIndex: 1000,
                                overflowY: 'auto',
                                backgroundColor: 'var(--accent)',
                                pointerEvents: 'auto'
                            }}
                        >
                            <div className="menu-overlay-container" style={{ display: 'flex', minHeight: '100%', width: '100%' }}>
                                {/* Left Pane */}
                                <div className="menu-pane-left" style={{
                                    width: '60%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'center',
                                    padding: '120px 8%',
                                    color: '#fff'
                                }}>
                                    <div className="menu-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
                                        {/* Main Links */}
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                            {[
                                                { name: 'Home', href: '/' },
                                                { name: 'About', href: '/about' },
                                                { name: 'Services', href: '/services' },
                                                { name: 'Process', href: '/process' },
                                                { name: 'Industries', href: '/industries' },
                                                { name: 'Showcase', href: '/projects' },
                                                { name: 'Blog', href: '/blog' }
                                            ].map(link => (
                                                <Link
                                                    key={link.name}
                                                    href={link.href}
                                                    onClick={() => setIsMenuOpen(false)}
                                                    className="menu-link-main"
                                                    style={{
                                                        fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                                                        fontWeight: 800,
                                                        textDecoration: 'none',
                                                        color: '#fff',
                                                        lineHeight: 1.1,
                                                        letterSpacing: '-0.03em',
                                                        fontFamily: 'var(--font-serif)',
                                                    }}
                                                >
                                                    {link.name}
                                                </Link>
                                            ))}
                                        </div>
                                        {/* Sub Links */}
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', paddingTop: '15px' }}>
                                            {[
                                                { name: 'Hospitality', href: '/sectors/hospitality' },
                                                { name: 'E-commerce', href: '/sectors/e-commerce' },
                                                { name: 'Education', href: '/sectors/education' },
                                                { name: 'Professional Services', href: '/sectors/professional-services' },
                                                { name: 'FAQs', href: '/faqs' },
                                                { name: 'Privacy Policy', href: '/privacy' }
                                            ].map(link => (
                                                <Link
                                                    key={link.name}
                                                    href={link.href}
                                                    onClick={() => setIsMenuOpen(false)}
                                                    className="menu-link-sub"
                                                    style={{
                                                        fontSize: '1.2rem',
                                                        fontWeight: 500,
                                                        textDecoration: 'none',
                                                        color: '#fff',
                                                        opacity: 0.9,
                                                        letterSpacing: '0.02em'
                                                    }}
                                                >
                                                    {link.name}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>

                                    <div style={{ marginTop: 'auto', paddingTop: '6rem', display: 'flex', gap: '1.5rem', fontSize: '0.9rem', fontWeight: 600 }}>
                                        <Link href="https://www.linkedin.com/showcase/evecture-studio" style={{ color: '#fff', textDecoration: 'none' }}>LinkedIn</Link>
                                        <Link href="https://www.instagram.com/evecture.studio/" style={{ color: '#fff', textDecoration: 'none' }}>Instagram</Link>
                                    </div>
                                </div>

                                {/* Right Pane */}
                                <div className="menu-pane-right" style={{
                                    width: '40%',
                                    backgroundColor: '#141412',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'center',
                                    padding: '120px 8%',
                                    color: '#fff'
                                }}>
                                    <span style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', marginBottom: '1rem', fontWeight: 600, letterSpacing: '0.05em' }}>Got An Idea?</span>
                                    <h2 style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', color: '#fff', marginBottom: '2.5rem', lineHeight: 1.1, textTransform: 'none', letterSpacing: '-0.02em', fontWeight: 800 }}>Let's craft <br />brilliance together!</h2>
                                    <Link href="/contact" onClick={() => setIsMenuOpen(false)} className="btn btn-light" style={{ width: 'fit-content' }}>Get In Touch</Link>

                                    <div style={{ marginTop: 'auto', paddingTop: '6rem', display: 'flex', flexWrap: 'wrap', gap: '1.5rem', color: '#fff', fontSize: '0.9rem', fontWeight: 500, opacity: 0.9 }}>
                                        <span>India</span>
                                        <span>USA</span>
                                        <span>UAE</span>
                                        <span>Vietnam</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <style>{`
                @media (max-width: 1024px) {
                    .desktop-nav { display: none !important; }
                }
                .nav-item:hover .nav-line {
                    width: 100% !important;
                    transition: width 0.3s ease;
                }
                .menu-overlay-container {
                    flex-direction: row;
                }
                .menu-link-main {
                    transition: transform 0.3s ease, opacity 0.3s ease;
                }
                .menu-link-main:hover {
                    transform: translateX(10px);
                    opacity: 0.8;
                }
                .menu-link-sub {
                    transition: transform 0.3s ease, opacity 0.3s ease;
                }
                .menu-link-sub:hover {
                    transform: translateX(5px);
                    opacity: 1 !important;
                }
                @media (max-width: 900px) {
                    .menu-overlay-container {
                        flex-direction: column;
                    }
                    .menu-pane-left, .menu-pane-right {
                        width: 100% !important;
                        min-height: auto !important;
                    }
                    .menu-pane-left {
                        padding-top: 100px !important;
                        padding-bottom: 60px !important;
                        padding-left: 20px !important;
                        padding-right: 20px !important;
                    }
                    .menu-pane-right {
                        padding-top: 60px !important;
                        padding-bottom: 60px !important;
                        padding-left: 20px !important;
                        padding-right: 20px !important;
                    }
                    .menu-grid {
                        grid-template-columns: 1fr !important;
                        gap: 2.5rem !important;
                    }
                }
            `}</style>
        </motion.nav>
    );
};

export default Header;
