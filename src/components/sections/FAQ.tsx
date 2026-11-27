"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
    {
        question: "What is your typical project timeline?",
        answer: "Most branding and UI/UX projects take between 4 to 8 weeks depending on the complexity and scope. Large-scale platforms may extend to 12 weeks."
    },
    {
        question: "Do you work with startups?",
        answer: "Absolutely. We specialize in helping ambitious startups bridge the gap between idea and market reality with world-class design systems."
    },
    {
        question: "How do you handle pricing?",
        answer: "We offer tailored, project-based pricing. Every project is unique, so we structure our costs based on the specific value and impact we deliver."
    },
    {
        question: "Do you offer post-launch support?",
        answer: "Yes, we provide ongoing partnerships to ensure your digital product continues to evolve and perform at its peak long after the initial launch."
    }
];

const FAQItem = ({ question, answer, index }: { question: string, answer: string, index: number }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.div
            style={{
                borderBottom: '1px solid rgba(0,0,0,0.08)',
                overflow: 'hidden'
            }}
        >
            <button
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    width: '100%',
                    padding: '1.8rem 0',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    textAlign: 'left',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--text-primary)'
                }}
            >
                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <span style={{
                        fontSize: '0.8rem',
                        color: 'var(--accent)',
                        fontWeight: 700,
                        opacity: 0.5,
                        fontFamily: 'monospace'
                    }}>
                        {(index + 1).toString().padStart(2, '0')}
                    </span>
                    <h4 style={{
                        fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
                        textTransform: 'none',
                        fontWeight: 500,
                        letterSpacing: '-0.01em'
                    }}>
                        {question}
                    </h4>
                </div>

                <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                        color: isOpen ? 'var(--accent)' : 'rgba(0,0,0,0.2)',
                        flexShrink: 0
                    }}
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M6 9L12 15L18 9" />
                    </svg>
                </motion.div>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <p style={{
                            paddingBottom: '2.5rem',
                            paddingLeft: '3.8rem',
                            maxWidth: '700px',
                            fontSize: '1rem',
                            lineHeight: 1.7,
                            color: 'var(--text-secondary)',
                            fontWeight: 400
                        }}>
                            {answer}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

const FAQ = () => {
    return (
        <section className="section" id="faq" style={{ background: '#fff' }}>
            <div className="container">
                <div style={{ marginBottom: '5rem', maxWidth: '800px', textAlign: 'center', margin: '0 auto 5rem' }}>
                    <span style={{
                        color: 'var(--accent)',
                        fontWeight: 700,
                        fontSize: '0.8rem',
                        letterSpacing: '0.2rem',
                        textTransform: 'uppercase',
                        display: 'block',
                        marginBottom: '1rem'
                    }}>
                        07 / Common Queries
                    </span>
                    <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', lineHeight: 1.1, marginBottom: '2rem', color: 'var(--text-primary)' }}>
                        Frequently <span style={{ opacity: 0.5 }}>Asked.</span>
                    </h2>
                </div>

                <div style={{ borderTop: '1px solid rgba(0,0,0,0.08)', maxWidth: '1000px', margin: '0 auto' }}>
                    {faqs.map((faq, index) => (
                        <FAQItem key={index} index={index} {...faq} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
