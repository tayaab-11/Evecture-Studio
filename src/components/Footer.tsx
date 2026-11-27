import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="footer-premium" style={{
            background: '#fff',
            padding: '80px 5% 40px',
            position: 'relative',
            overflow: 'hidden',
            color: '#141412',
            borderTop: '1px solid rgba(0,0,0,0.05)'
        }}>
            {/* Large Background Logo Text */}
            <div style={{
                position: 'absolute',
                bottom: '-20px',
                right: '-20px',
                fontSize: 'clamp(4rem, 15vw, 10rem)',
                fontWeight: 900,
                opacity: 0.04,
                pointerEvents: 'none',
                lineHeight: 1,
                letterSpacing: '-0.05em',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
                color: '#000'
            }}>
                EVECTURE
            </div>

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1.5fr 1fr 1fr 1fr',
                    gap: '4rem',
                    marginBottom: '80px'
                }} className="footer-grid">

                    {/* Brand Column */}
                    <div style={{ maxWidth: '300px' }}>
                        <Link href="/"
                            style={{
                                fontSize: '1.5rem',
                                fontWeight: 900,
                                fontFamily: 'var(--font-serif)',
                                letterSpacing: '-0.05em',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                textDecoration: 'none',
                                color: '#141412',
                                marginBottom: '2rem'
                            }}
                        >
                            <img
                                src="/favicon/apple-touch-icon.png"
                                alt="EVECTURE logo"
                                style={{ width: '32px', height: '32px', objectFit: 'contain' }}
                            />
                            EVECTURE
                        </Link>
                        <p style={{
                            fontSize: '0.9rem',
                            lineHeight: 1.6,
                            opacity: 0.6,
                            color: '#141412',
                            marginBottom: '2rem'
                        }}>
                            A boutique digital studio crafting legendary brand experiences and high-performance digital products for visionary companies.
                        </p>
                        <div style={{ display: 'flex', gap: '1.5rem' }}>
                            <a href="https://www.instagram.com/evecture.studio/" className="social-icon">
                                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
                            </a>
                            <a href="https://www.linkedin.com/showcase/evecture-studio" className="social-icon">
                                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                            </a>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h5 className="footer-title">STUDIO</h5>
                        <ul className="footer-links-list">
                            <li><Link href="/">Home</Link></li>
                            <li><Link href="/projects">Showcase</Link></li>
                            <li><Link href="/project-enquiry">Process</Link></li>
                            <li><Link href="/blog">Insights</Link></li>
                            <li><Link href="/faqs">FAQs</Link></li>
                        </ul>
                    </div>

                    {/* Sectors */}
                    <div>
                        <h5 className="footer-title">EXPERTISE</h5>
                        <ul className="footer-links-list">
                            <li><Link href="/sectors/hospitality">Hospitality</Link></li>
                            <li><Link href="/sectors/e-commerce">E-commerce</Link></li>
                            <li><Link href="/sectors/education">Education</Link></li>
                            <li><Link href="/sectors/professional-services">Business</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h5 className="footer-title">CONNECT</h5>
                        <ul className="footer-links-list">
                            <li style={{ marginBottom: '1.5rem' }}>
                                <a href="mailto:hello@evecture.studio" style={{ textTransform: 'none', letterSpacing: '0', fontSize: '1rem' }}>
                                    hello@evecture.studio
                                </a>
                            </li>
                            <li style={{ color: 'rgba(0,0,0,0.4)', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.1em', fontWeight: 700, marginBottom: '0.5rem' }}>
                                Call Us
                            </li>
                            <li>
                                <a href="tel:+91907090060" style={{ textTransform: 'none', letterSpacing: '0', display: 'block', marginBottom: '0.4rem' }}>
                                    +91-9070900680
                                </a>
                            </li>
                            <li>
                                <a href="tel:+919796800680" style={{ textTransform: 'none', letterSpacing: '0', display: 'block' }}>
                                    +91-9796800680
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Line */}
                <div style={{
                    paddingTop: '40px',
                    borderTop: '1px solid rgba(0,0,0,0.05)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: '0.7rem',
                    opacity: 0.4,
                    letterSpacing: '0.05em'
                }} className="footer-bottom">
                    <div>© 2026 EVECTURE STUDIO. FABRICATING LEGENDS.</div>
                    <div style={{ display: 'flex', gap: '2rem' }}>
                        <Link href="/sitemap" style={{ color: 'inherit', textDecoration: 'none' }}>SITEMAP</Link>
                        <Link href="/privacy" style={{ color: 'inherit', textDecoration: 'none' }}>PRIVACY POLICY</Link>
                        <Link href="/terms" style={{ color: 'inherit', textDecoration: 'none' }}>TERMS OF SERVICE</Link>
                    </div>
                </div>
            </div>

            <style>{`
                .footer-title {
                    color: var(--accent);
                    font-size: 0.75rem;
                    font-weight: 800;
                    letter-spacing: 0.2em;
                    margin-bottom: 2rem;
                    text-transform: uppercase;
                }
                .footer-links-list {
                    list-style: none;
                    padding: 0;
                    margin: 0;
                }
                .footer-links-list li {
                    margin-bottom: 0.8rem;
                }
                .footer-links-list a {
                    color: #141412;
                    text-decoration: none;
                    font-size: 0.85rem;
                    font-weight: 600;
                    opacity: 0.5;
                    transition: all 0.3s ease;
                    display: inline-block;
                    text-transform: uppercase;
                    letter-spacing: 0.1em;
                }
                .footer-links-list a:hover {
                    opacity: 1;
                    color: var(--accent);
                    transform: translateX(5px);
                }
                .social-icon {
                    color: #141412;
                    opacity: 0.3;
                    transition: all 0.3s ease;
                }
                .social-icon:hover {
                    opacity: 1;
                    color: var(--accent);
                    transform: translateY(-3px);
                }
                @media (max-width: 900px) {
                    .footer-grid {
                        grid-template-columns: 1fr 1fr !important;
                        gap: 3rem !important;
                    }
                }
                @media (max-width: 600px) {
                    .footer-grid {
                        grid-template-columns: 1fr !important;
                    }
                    .footer-bottom {
                        flex-direction: column !important;
                        gap: 1rem !important;
                        text-align: center !important;
                    }
                }
            `}</style>
        </footer>
    );
};

export default Footer;
