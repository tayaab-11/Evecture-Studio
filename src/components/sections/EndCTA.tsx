"use client";

import { motion } from 'framer-motion';
import Footer from '../Footer';

const EndCTA = () => {
    return (
        <>
            {/* CTA Section - Black */}
            <section className="section dark-section" style={{ background: '#141412', color: '#fff', paddingLeft: '5%', paddingRight: '5%', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 style={{ fontSize: 'clamp(2.2rem, 8vw, 4.5rem)', lineHeight: 0.9, marginBottom: '2.5rem', letterSpacing: '-0.02em' }}>
                            Let's build <br /> something <br /> <span style={{ color: 'var(--accent)' }}>Legendary.</span>
                        </h2>
                        <a
                            href="/contact"
                            className="btn cta-btn"
                            style={{
                                borderColor: '#fff',
                                color: '#fff',
                                padding: '1rem 3rem',
                                textDecoration: 'none',
                                display: 'inline-block'
                            }}
                        >
                            Start a Conversation
                        </a>
                    </motion.div>
                </div>

                <style>{`
                    .cta-btn:hover {
                        background: #fff !important;
                        color: #141412 !important;
                    }
                `}</style>
            </section>

            <Footer />
        </>
    );
};

export default EndCTA;
