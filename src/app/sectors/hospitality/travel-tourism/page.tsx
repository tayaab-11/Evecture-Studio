"use client";

import Link from "next/link";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Smartphone, Search, Zap,
    CheckCircle, AlertTriangle, Globe, Clock,
    Palette, Target, TrendingUp, MessageCircle, ArrowRight
} from 'lucide-react';
import Header from '@/components/Header';
import Testimonials from '@/components/sections/Testimonials';
import Footer from '@/components/Footer';

// Data for sections
const trustIndicators = [
    { text: "100+ websites delivered" },
    { text: "7-21 day turnaround" },
    { text: "100% satisfaction guarantee" }
];

const problems = [
    {
        title: "Lost in the Google Search Results",
        description: "Your competitors show up on page 1. You don't. Customers can't find you, so they book with agencies they can find. An SEO-optimized website puts you back on the map.",
        icon: <Search className="w-8 h-8 text-red-500" style={{ color: '#ef4444' }} />
    },
    {
        title: "Your Website Looks Outdated",
        description: "First impressions matter. If your website looks like it was built a decade ago, customers assume your tours are just as outdated. Modern design builds trust.",
        icon: <AlertTriangle className="w-8 h-8 text-amber-500" style={{ color: '#f59e0b' }} />
    },
    {
        title: "You're Invisible to Online Searchers",
        description: "No website means no Google presence. No Google presence means customers searching for 'tour packages in [your city]' will never find you.",
        icon: <Globe className="w-8 h-8 text-gray-500" style={{ color: '#6b7280' }} />
    }
];

const solutions = [
    {
        title: "Solution 1",
        description: "We build travel websites that rank on Google, load in under 3 seconds, and convert visitors into customers."
    },
    {
        title: "Solution 2",
        description: "Every website includes a dynamic package showcase system. Add new tours, update itineraries, change prices—all without touching code."
    },
    {
        title: "Solution 3",
        description: "Modern, mobile-first designs that look stunning on every device. Because your customers browse on their phones, not their desktops."
    },
    {
        title: "Solution 4",
        description: "SEO-optimized from day one. Meta tags, schema markup, fast loading speeds, mobile optimization—everything Google looks for."
    }
];

const valueProps = [
    {
        icon: <Smartphone className="w-8 h-8" />,
        title: "Mobile-First Design",
        description: "Every pixel optimized for smartphone browsing. Your site will look perfect whether customers view it on iPhone, Android, tablet, or desktop."
    },
    {
        icon: <Zap className="w-8 h-8" />,
        title: "Lightning-Fast Performance",
        description: "Sub-3-second load times guaranteed. Fast sites rank higher on Google and convert more visitors. Slow sites lose customers."
    },
    {
        icon: <Palette className="w-8 h-8" />,
        title: "Stunning Visual Design",
        description: "Travel is visual. We create galleries and layouts that make your destinations irresistible. Professional photography integration included."
    },
    {
        icon: <Target className="w-8 h-8" />,
        title: "Lead Capture System",
        description: "Every visitor is a potential customer. Built-in inquiry forms, automated email responses, and lead tracking so you never miss an opportunity."
    },
    {
        icon: <TrendingUp className="w-8 h-8" />,
        title: "Built for SEO",
        description: "Technical optimization that helps you rank for 'tour packages [your city]' and other high-intent searches. More visibility = more bookings."
    },
    {
        icon: <MessageCircle className="w-8 h-8" />,
        title: "One-Click Communication",
        description: "WhatsApp integration, click-to-call buttons, smart contact forms. Make it effortless for customers to reach you."
    }
];

const processSteps = [
    {
        step: 1,
        title: "Discovery Call (15 minutes)",
        description: "We learn about your business, target customers, tour specialties, and website goals."
    },
    {
        step: 2,
        title: "Strategy & Proposal",
        description: "We create a custom plan tailored to your needs and show you exactly what you'll get."
    },
    {
        step: 3,
        title: "Design & Development",
        description: "Our team builds your site while you focus on running your business. We keep you updated every step."
    },
    {
        step: 4,
        title: "Launch & Support",
        description: "Your site goes live. We provide training, documentation, and ongoing support so you're never stuck."
    }
];

const faqs = [
    {
        question: "How long does it take to build a travel website?",
        answer: "Typically 7-21 days from kickoff to launch, depending on the complexity of your requirements and how quickly we receive your content."
    },
    {
        question: "Can I update tour packages myself?",
        answer: "Yes! We build a user-friendly content management system (CMS) that lets you easily add new tours, update itineraries, and change prices without any coding knowledge."
    },
    {
        question: "Is the website SEO friendly?",
        answer: "Absolutely. We implement technical SEO best practices from day one, including schema markup for events/tours, fast loading speeds, and mobile optimization to help you rank on Google."
    },
    {
        question: "Do you provide hosting and support?",
        answer: "We offer ongoing support packages that include hosting, security updates, and regular backups to ensure your business stays online and secure."
    }
];

// Reusing FAQ Item Component logic locally since I need specific data
const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.div style={{ borderBottom: '1px solid rgba(0,0,0,0.08)', overflow: 'hidden' }}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    width: '100%',
                    padding: '1.5rem 0',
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
                <h4 style={{ fontSize: '1.1rem', fontWeight: 600 }}>{question}</h4>
                <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ color: isOpen ? 'var(--accent)' : 'rgba(0,0,0,0.3)' }}
                >
                    <ArrowRight style={{ transform: 'rotate(90deg)' }} />
                </motion.div>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <p style={{ paddingBottom: '1.5rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{answer}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

const TravelTourism = () => {
    return (
        <main>
            {/* Background Grid Lines */}
            <div className="grid-bg">
                <div className="grid-line" />
                <div className="grid-line" />
                <div className="grid-line" />
                <div className="grid-line" />
            </div>

            <Header variant="dark" />

            {/* HERO SECTION */}
            <section className="section" style={{ background: '#fff', paddingTop: '180px', minHeight: '90vh', paddingBottom: '5rem' }}>
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}
                    >
                        {/* Hero Subheadlines */}
                        <div style={{
                            display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap',
                            marginBottom: '2rem', color: 'var(--accent)', fontWeight: 600,
                            textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.8rem'
                        }}>
                            <span>Mobile-first designs</span>
                            <span>•</span>
                            <span>SEO-ready</span>
                            <span>•</span>
                            <span>Fast delivery</span>
                        </div>

                        <h1 style={{
                            fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
                            lineHeight: 1.1,
                            letterSpacing: '-0.02em',
                            marginBottom: '1.5rem',
                            fontWeight: 800
                        }}>
                            Get More Bookings Without Spending More on Ads
                        </h1>
                        <p style={{
                            fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
                            color: 'var(--text-secondary)',
                            maxWidth: '700px',
                            margin: '0 auto 3rem',
                            lineHeight: 1.6
                        }}>
                            Professional travel websites that actually convert visitors into customers
                        </p>

                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <Link href="#contact" className="btn btn-dark" style={{ padding: '1rem 2rem', fontSize: '1rem' }}>
                                Get Your Free Consultation
                            </Link>
                            <a href="https://wa.me/" target="_blank" rel="noreferrer" className="btn" style={{
                                padding: '1rem 2rem', fontSize: '1rem', background: '#25D366', color: '#fff',
                                border: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem'
                            }}>
                                <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* TRUST INDICATORS */}
            <section style={{ background: '#f8f9fa', padding: '3rem 0', borderTop: '1px solid rgba(0,0,0,0.05)', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                <div className="container">
                    <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '3rem' }}>
                        {trustIndicators.map((item, index) => (
                            <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                                <CheckCircle className="w-5 h-5" style={{ color: 'var(--accent)' }} />
                                {item.text}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* PROBLEM SECTION */}
            <section className="section" style={{ background: '#fff' }}>
                <div className="container" style={{ maxWidth: '1200px' }}>
                    <div style={{ marginBottom: '4rem', textAlign: 'center' }}>
                        <span style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.2rem', textTransform: 'uppercase' }}>
                            THE PROBLEM
                        </span>
                        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginTop: '0.5rem' }}>Why You're Losing Bookings</h2>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        {problems.map((item, index) => (
                            <div key={index} style={{
                                padding: '2.5rem', background: '#fff', border: '1px solid #eee',
                                borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.02)'
                            }}>
                                <div style={{ marginBottom: '1.5rem' }}>{item.icon}</div>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', fontWeight: 700 }}>{item.title}</h3>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* SOLUTION STATEMENTS */}
            <section className="section" style={{ background: '#1c1c1c', color: '#fff' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
                        <div>
                            <span style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.2rem', textTransform: 'uppercase' }}>
                                OUR SOLUTION
                            </span>
                            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginTop: '0.5rem', marginBottom: '3rem' }}>
                                We Build Travel Engines, Not Just Websites
                            </h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                {solutions.map((item, index) => (
                                    <div key={index} style={{ display: 'flex', gap: '1rem' }}>
                                        <div style={{
                                            background: 'rgba(255,255,255,0.1)', width: '30px', height: '30px',
                                            borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            flexShrink: 0, fontSize: '0.9rem', fontWeight: 700
                                        }}>
                                            {index + 1}
                                        </div>
                                        <p style={{ opacity: 0.9, lineHeight: 1.6 }}>
                                            {item.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        {/* Abstract Representation of Solution */}
                        <div style={{
                            background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)',
                            border: '1px solid rgba(255,255,255,0.1)', borderRadius: '24px', padding: '3rem',
                            aspectRatio: '1/1', display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                            <Globe className="w-32 h-32 text-gray-400" style={{ opacity: 0.5 }} />
                        </div>
                    </div>
                </div>
            </section>

            {/* VALUE PROPOSITIONS */}
            <section className="section" style={{ background: '#fff' }}>
                <div className="container">
                    <div style={{ marginBottom: '5rem', textAlign: 'center' }}>
                        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>Everything You Need to Scale</h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '3rem 2rem' }}>
                        {valueProps.map((item, index) => (
                            <div key={index} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <div style={{
                                    width: '60px', height: '60px', background: 'rgba(59, 130, 246, 0.1)',
                                    color: 'var(--accent)', borderRadius: '12px', display: 'flex',
                                    alignItems: 'center', justifyContent: 'center', marginBottom: '0.5rem'
                                }}>
                                    {item.icon}
                                </div>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{item.title}</h3>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* PROCESS/TIMELINE */}
            <section className="section" style={{ background: '#f8f9fa' }}>
                <div className="container">
                    <div style={{ marginBottom: '4rem' }}>
                        <span style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.2rem', textTransform: 'uppercase' }}>
                            TIMELINE: 7-21 DAYS
                        </span>
                        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginTop: '0.5rem' }}>Simple, Stress-Free Process</h2>
                    </div>

                    <div style={{ position: 'relative' }}>
                        {/* Vertical Line for Desktop */}
                        <div className="process-line" style={{
                            position: 'absolute', left: '25px', top: '0', bottom: '0',
                            width: '2px', background: 'rgba(0,0,0,0.1)', zIndex: 0
                        }} />

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
                            {processSteps.map((step, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    style={{ display: 'flex', gap: '2rem', position: 'relative', zIndex: 1 }}
                                >
                                    <div style={{
                                        width: '50px', height: '50px', background: '#fff', border: '2px solid var(--accent)',
                                        borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontSize: '1.2rem', fontWeight: 700, color: 'var(--accent)', flexShrink: 0
                                    }}>
                                        {step.step}
                                    </div>
                                    <div style={{ paddingTop: '0.5rem' }}>
                                        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>{step.title}</h3>
                                        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{step.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* TESTIMONIALS - Reusing Home Component */}
            <Testimonials />

            {/* CASE STUDIES / TRAVEL PROJECTS */}
            <section className="section" style={{ background: '#fff' }}>
                <div className="container">
                    <div style={{ marginBottom: '4rem', textAlign: 'center' }}>
                        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>Recent Travel Projects</h2>
                    </div>
                    {/* Placeholder Grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        {[
                            { title: "Himalayan Adventures", category: "Tour Operator", image: "https://images.unsplash.com/photo-1533130061792-649d45df8c2d?auto=format&fit=crop&q=80" },
                            { title: "Urban Stays", category: "Hotel Booking", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80" },
                            { title: "Island Escapes", category: "Travel Agency", image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&q=80" },
                        ].map((project, i) => (
                            <div key={i} style={{ borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                                <div style={{ aspectRatio: '16/10', overflow: 'hidden' }}>
                                    <img src={project.image} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }} />
                                </div>
                                <div style={{ padding: '1.5rem', background: '#fff' }}>
                                    <span style={{ fontSize: '0.8rem', color: 'var(--accent)', textTransform: 'uppercase', fontWeight: 600 }}>{project.category}</span>
                                    <h3 style={{ marginTop: '0.5rem', fontSize: '1.2rem' }}>{project.title}</h3>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQs */}
            <section className="section" style={{ background: '#f8f9fa' }}>
                <div className="container">
                    <div style={{ marginBottom: '4rem', textAlign: 'center' }}>
                        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>Common Questions</h2>
                    </div>
                    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                        {faqs.map((faq, index) => (
                            <FAQItem key={index} {...faq} />
                        ))}
                    </div>
                </div>
            </section>

            {/* FINAL CTA & FOOTER */}
            <section style={{ background: '#141412', color: '#fff', padding: '100px 5% 60px', borderTop: '1px solid rgba(255,255,255,0.1)' }} id="contact">
                <div className="container" style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', lineHeight: 1.1, marginBottom: '2rem' }}>
                            Ready to Transform Your <br /> <span style={{ color: 'var(--accent)' }}>Travel Business?</span>
                        </h2>
                        <p style={{ fontSize: '1.2rem', opacity: 0.7, maxWidth: '600px', margin: '0 auto 3rem' }}>
                            Book a free 15-minute strategy call. We'll discuss your goals, show you examples, and create a custom plan.
                        </p>

                        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '3rem' }}>
                            <Link href="/contact" className="btn" style={{
                                background: '#fff', color: '#141412', padding: '1rem 2rem',
                                border: '1px solid #fff', fontWeight: 600, textDecoration: 'none'
                            }}>
                                Schedule Free Consultation
                            </Link>
                            <a href="https://wa.me/" className="btn" style={{
                                background: 'transparent', color: '#fff', padding: '1rem 2rem',
                                border: '1px solid rgba(255,255,255,0.3)', fontWeight: 600,
                                display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none'
                            }}>
                                <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
                            </a>
                        </div>

                        <p style={{ fontSize: '0.9rem', opacity: 0.5 }}>
                            No sales pressure. No obligations. Just honest advice from developers who understand travel.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Footer Component from main site */}
            <Footer />
        </main>
    );
};

export default TravelTourism;
