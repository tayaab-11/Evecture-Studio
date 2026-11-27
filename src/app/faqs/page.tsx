"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import EndCTA from '@/components/sections/EndCTA';

const faqs = {
    general: [
        {
            question: "What is Evecture Studio?",
            answer: "Evecture Studio is a boutique digital studio crafting premium brand experiences and high-performance digital products for visionary companies. We focus on connecting brands with their audience through thoughtful design and cutting-edge technology."
        },
        {
            question: "Where are you located?",
            answer: "We are a remote-first digital studio, allowing us to collaborate seamlessly with visionary clients across the globe."
        },
        {
            question: "What core services do you provide?",
            answer: "We specialize in Web Design & Development, Brand Identity creation, UI/UX Design, SEO optimization, and comprehensive Digital Concept Strategies."
        },
        {
            question: "Do you only work with specific industries?",
            answer: "While we have extensive experience in Hospitality, Tech, and Education, we are industry-agnostic. We believe great design and strategic thinking can elevate any brand, regardless of the sector."
        },
        {
            question: "What makes Evecture Studio different?",
            answer: "We don't just build websites; we craft digital legends. Our boutique approach means you get direct access to senior talent, bespoke solutions tailormade for your brand, and a relentless focus on quality over quantity."
        }
    ],
    clients: [
        {
            question: "How does the onboarding process work?",
            answer: "We start with an initial discovery call to understand your vision and goals. We then proceed with strategic planning, design, and development, maintaining full transparency at every phase. You can check our Process page for a detailed breakdown."
        },
        {
            question: "What is your typical project timeline?",
            answer: "Timelines vary depending on project complexity. A standard web design and development project typically takes between 4 to 12 weeks from discovery to final launch."
        },
        {
            question: "Do you offer post-launch support and maintenance?",
            answer: "Yes, absolutely. We offer tailored maintenance packages to ensure your digital product remains secure, up-to-date, and continues to perform optimally over time."
        },
        {
            question: "How much do your services cost?",
            answer: "Every project is unique, so we custom-quote based on your specific requirements, timeline, and constraints. Reach out to us for a tailored proposal."
        },
        {
            question: "Will I have a dedicated project manager?",
            answer: "Yes. You will be assigned a dedicated point of contact who will ensure smooth communication, manage timelines, and keep you updated at every project milestone."
        },
        {
            question: "What do you need from me before starting a project?",
            answer: "We typically need your brand guidelines (if any), initial project brief, access to current digital assets, and a clear understanding of your goals and target audience."
        }
    ],
    designers: [
        {
            question: "Are you currently hiring designers or developers?",
            answer: "We are always on the lookout for exceptional talent. If you are passionate about crafting premium digital experiences and have a strong portfolio, please reach out via hello@evecture.studio."
        },
        {
            question: "What tools does the Evecture team use?",
            answer: "Our primary toolstack includes Figma for UI/UX design, Next.js and React for frontend development, and Supabase for robust backend solutions. We also use Framer Motion for bringing our interfaces to life with micro-interactions."
        },
        {
            question: "Do you take on freelance team members for specific projects?",
            answer: "We occasionally collaborate with specialized freelancers when a project requires specific niche expertise (e.g., 3D modeling, advanced animations). Feel free to connect with us and share your specialty."
        },
        {
            question: "Do you offer internships or mentorship programs?",
            answer: "Yes, we believe in nurturing the next generation of creative talent. Keep an eye on our LinkedIn and Instagram for announcements regarding our internship cycles."
        },
        {
            question: "What do you look for in a candidate's portfolio?",
            answer: "We look for a strong sense of typography, smooth interactive prototypes, attention to detail, and case studies that clearly explain your problem-solving process and strategic rationale."
        }
    ]
};

export default function FaqsPage() {
    const [activeCategory, setActiveCategory] = useState<'general' | 'clients' | 'designers'>('general');
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFaq = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const categories = [
        { id: 'general', label: 'General' },
        { id: 'clients', label: 'For Clients' },
        { id: 'designers', label: 'For Designers' }
    ] as const;

    return (
        <main style={{ backgroundColor: '#fff', minHeight: '100vh', color: '#141412' }}>
            <Header variant="dark" />

            <section style={{ paddingTop: '180px', paddingBottom: '3rem', position: 'relative' }}>
                <div className="container">
                    <span style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.2rem', textTransform: 'uppercase', display: 'block', marginBottom: '1rem' }}>
                        Need Answers?
                    </span>
                    <h1 style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', lineHeight: 1.1, marginBottom: '1.5rem', fontWeight: 800 }}>
                        Frequently Asked <br /> Questions.
                    </h1>
                    <p style={{ fontSize: '1.2rem', color: 'rgba(0,0,0,0.7)', maxWidth: '600px', lineHeight: 1.6, marginBottom: '4rem' }}>
                        Everything you need to know about Evecture Studio, our process, and how we collaborate with our partners.
                    </p>

                    {/* Category Selector */}
                    <div style={{
                        display: 'flex',
                        gap: '1rem',
                        marginBottom: '4rem',
                        flexWrap: 'wrap',
                        borderBottom: '1px solid rgba(0,0,0,0.05)',
                        paddingBottom: '1.5rem'
                    }}>
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => {
                                    setActiveCategory(category.id);
                                    setOpenIndex(null); // Reset open FAQ when switching categories
                                }}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    fontSize: '1rem',
                                    fontWeight: activeCategory === category.id ? 800 : 500,
                                    color: activeCategory === category.id ? '#141412' : 'rgba(0,0,0,0.4)',
                                    cursor: 'pointer',
                                    padding: '0.5rem 1rem 0.5rem 0',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.1em',
                                    transition: 'all 0.3s ease',
                                    position: 'relative'
                                }}
                            >
                                {category.label}
                                {activeCategory === category.id && (
                                    <motion.div
                                        layoutId="activeCategory"
                                        style={{
                                            position: 'absolute',
                                            bottom: '-1.5rem',
                                            left: 0,
                                            width: '50%',
                                            height: '2px',
                                            background: 'var(--accent)',
                                        }}
                                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                                    />
                                )}
                            </button>
                        ))}
                    </div>

                    {/* FAQ List */}
                    <div style={{ maxWidth: '800px', margin: '0 0' }}>
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeCategory}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.4 }}
                            >
                                {faqs[activeCategory].map((faq, index) => {
                                    const isOpen = openIndex === index;
                                    return (
                                        <div
                                            key={index}
                                            style={{
                                                borderBottom: '1px solid rgba(0,0,0,0.05)',
                                                padding: '2rem 0',
                                            }}
                                        >
                                            <button
                                                onClick={() => toggleFaq(index)}
                                                style={{
                                                    width: '100%',
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                    alignItems: 'center',
                                                    background: 'none',
                                                    border: 'none',
                                                    cursor: 'pointer',
                                                    textAlign: 'left',
                                                    padding: 0,
                                                }}
                                            >
                                                <h3 style={{
                                                    fontSize: 'clamp(1.2rem, 3vw, 1.5rem)',
                                                    fontWeight: 700,
                                                    color: '#141412',
                                                    margin: 0,
                                                    paddingRight: '2rem'
                                                }}>
                                                    {faq.question}
                                                </h3>
                                                <div style={{
                                                    position: 'relative',
                                                    width: '24px',
                                                    height: '24px',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    flexShrink: 0
                                                }}>
                                                    <motion.div
                                                        animate={{ rotate: isOpen ? 180 : 0 }}
                                                        transition={{ duration: 0.3 }}
                                                        style={{
                                                            width: '100%',
                                                            height: '2px',
                                                            background: '#141412',
                                                            position: 'absolute'
                                                        }}
                                                    />
                                                    <motion.div
                                                        animate={{ rotate: isOpen ? 180 : 90, opacity: isOpen ? 0 : 1 }}
                                                        transition={{ duration: 0.3 }}
                                                        style={{
                                                            width: '100%',
                                                            height: '2px',
                                                            background: '#141412',
                                                            position: 'absolute'
                                                        }}
                                                    />
                                                </div>
                                            </button>

                                            <AnimatePresence>
                                                {isOpen && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0, marginTop: 0 }}
                                                        animate={{ height: 'auto', opacity: 1, marginTop: '1.5rem' }}
                                                        exit={{ height: 0, opacity: 0, marginTop: 0 }}
                                                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                                                        style={{ overflow: 'hidden' }}
                                                    >
                                                        <p style={{
                                                            fontSize: '1.1rem',
                                                            lineHeight: 1.6,
                                                            color: 'rgba(0,0,0,0.6)',
                                                            margin: 0,
                                                            paddingBottom: '1rem'
                                                        }}>
                                                            {faq.answer}
                                                        </p>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    );
                                })}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </section>

            <div style={{ paddingTop: '2rem' }}>
                <EndCTA />
            </div>

            <Footer />
        </main>
    );
}
