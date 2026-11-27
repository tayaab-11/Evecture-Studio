"use client";
import Link from "next/link";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Smartphone, Zap, CheckCircle, Globe, Key,
    Palette, Target, TrendingUp, MessageCircle, ArrowRight
} from 'lucide-react';
import Header from '@/components/Header';
import Testimonials from '@/components/sections/Testimonials';
import Footer from '@/components/Footer';
import { fetchProjects } from '@/lib/supabase';
import type { Project } from '@/types';

// Data for sections
const trustIndicators = [
    { text: "Increase direct bookings by 30%+" },
    { text: "Zero commission fees" },
    { text: "Mobile-first booking engine" }
];

const problems = [
    {
        title: "Drowning in OTA Commissions",
        description: "Booking.com and Expedia take 15-20% of your revenue. You rely on them because your own website doesn't convert lookers into bookers.",
        icon: <Target className="w-8 h-8 text-red-500" style={{ color: '#ef4444' }} />
    },
    {
        title: "Your Property Looks Better in Real Life",
        description: "Your current website fails to capture the ambiance and luxury of your property. Potential guests leave because they aren't impressed.",
        icon: <Palette className="w-8 h-8 text-amber-500" style={{ color: '#f59e0b' }} />
    },
    {
        title: "Mobile Booking is a Nightmare",
        description: "60% of travel bookings happen on mobile. If your site is hard to use on a phone, you're handing guests to your competitors.",
        icon: <Smartphone className="w-8 h-8 text-gray-500" style={{ color: '#6b7280' }} />
    }
];

const solutions = [
    {
        title: "Direct Booking First",
        description: "We design every page to push users toward your direct booking engine. We integrate seamlessly with systems like Cloudbeds, SiteMinder, and more."
    },
    {
        title: "Immersive Visual storytelling",
        description: "High-end photo galleries, video tours, and atmospheric design that makes guests feel like they're already there."
    },
    {
        title: "Local SEO Dominance",
        description: "Rank for 'boutique hotel in [city]' and 'luxury resort [location]'. We optimize your site to capture high-intent search traffic."
    },
    {
        title: "Lightning Fast Performance",
        description: "A slow website kills conversions. Our builds retain guests with sub-second page loads, even with high-res imagery."
    }
];

const valueProps = [
    {
        icon: <Key className="w-8 h-8" />,
        title: "Seamless Booking Integration",
        description: "Whether you use simple booking forms or complex PMS integrations, we make the booking process frictionless for your guests."
    },
    {
        icon: <Zap className="w-8 h-8" />,
        title: "Stop Paying Commissions",
        description: "Every direct booking saves you 15-20%. A professional website pays for itself in just a few months of commission savings."
    },
    {
        icon: <Target className="w-8 h-8" />,
        title: "Guest Experience Focus",
        description: "From amenities to room details, we structure information exactly how guests want to see it, reducing pre-booking questions."
    },
    {
        icon: <Smartphone className="w-8 h-8" />,
        title: "100% Mobile Optimized",
        description: "We test on every device. Your booking flow will be smooth and intuitive, whether on an iPhone, Android, or tablet."
    },
    {
        icon: <TrendingUp className="w-8 h-8" />,
        title: "Upsell Opportunities",
        description: "Highlight packages, spa services, and dining options directly in the user flow to increase average revenue per guest."
    },
    {
        icon: <MessageCircle className="w-8 h-8" />,
        title: "Automated Communication",
        description: "Integrate WhatsApp/Chatbots to answer common questions like check-in times and parking instantly."
    }
];

const processSteps = [
    {
        step: 1,
        title: "Discovery & Strategy",
        description: "We analyze your property, target guest profile, and current booking metrics to set clear growth goals."
    },
    {
        step: 2,
        title: "UX Design & Visuals",
        description: "We create a design that reflects your brand's unique atmosphere, focusing on visual impact and ease of booking."
    },
    {
        step: 3,
        title: "Development & Integration",
        description: "We build your site and connect your booking engine, ensuring inventory and pricing sync perfectly."
    },
    {
        step: 4,
        title: "Launch & Growth",
        description: "We go live, monitor booking performance, and help you shift reliance from OTAs to direct channels."
    }
];

const faqs = [
    {
        question: "Does the website come with a booking engine?",
        answer: "We can integrate with your existing booking engine (like Cloudbeds, Little Hotelier, etc.) or set up a new direct booking system for you."
    },
    {
        question: "Can I update room rates and photos myself?",
        answer: "Absolutely. We build on user-friendly CMS platforms allowing you to easily update seasonal rates, photos, and descriptions without coding."
    },
    {
        question: "How do you help with SEO?",
        answer: "We implement technical SEO, optimize for local keywords (e.g., 'hotels in [city]'), and set up Google My Business integration to improve your visibility."
    },
    {
        question: "How long does it take?",
        answer: "Most hotel websites are launched within 3-4 weeks, depending on the complexity of integrations and content readiness."
    }
];

// Reusing FAQ Item Component logic locally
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

const HotelsResorts = () => {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadProjects = async () => {
            try {
                const fetchedProjects = await fetchProjects();
                // Filter or slice as needed. Ideally filter for 'hospitality' category if available in data
                setProjects(fetchedProjects.slice(0, 3));
            } catch (error) {
                console.error("Error loading projects", error);
            } finally {
                setLoading(false);
            }
        };
        loadProjects();
    }, []);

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
            <section style={{
                position: 'relative',
                height: '100vh',
                minHeight: '700px',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                overflow: 'hidden'
            }}>
                {/* Background Image with Overlay */}
                <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: -1
                }}>
                    <img
                        src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80"
                        alt="Luxury Hotel"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div style={{
                        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                        background: 'linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.8))'
                    }}></div>
                </div>

                <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}
                    >
                        <div style={{
                            display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap',
                            marginBottom: '2rem'
                        }}>
                            {['Direct Booking Focused', 'OTA Integration', 'Luxury Design'].map((tag, i) => (
                                <span key={i} style={{
                                    background: 'rgba(255,255,255,0.15)',
                                    backdropFilter: 'blur(10px)',
                                    padding: '0.5rem 1rem',
                                    borderRadius: '50px',
                                    fontSize: '0.8rem',
                                    fontWeight: 600,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em',
                                    border: '1px solid rgba(255,255,255,0.2)'
                                }}>
                                    {tag}
                                </span>
                            ))}
                        </div>

                        <h1 style={{
                            fontSize: 'clamp(2.5rem, 8vw, 5rem)',
                            lineHeight: 1.1,
                            letterSpacing: '-0.02em',
                            marginBottom: '1.5rem',
                            fontWeight: 800,
                            textShadow: '0 2px 20px rgba(0,0,0,0.3)'
                        }}>
                            Stop Paying Commissions. <br />
                            Get <span style={{ color: 'var(--accent)' }}>Direct Bookings.</span>
                        </h1>

                        <p style={{
                            fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
                            opacity: 0.9,
                            maxWidth: '700px',
                            margin: '0 auto 3rem',
                            lineHeight: 1.6
                        }}>
                            High-converting websites for hotels & resorts that turn lookers into bookers.
                        </p>

                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <Link href="/contact" className="btn" style={{
                                background: '#fff', color: '#000', padding: '1rem 2.5rem',
                                fontSize: '1rem', fontWeight: 700, border: 'none', textDecoration: 'none'
                            }}>
                                Start Your Project
                            </Link>
                            <a href="https://wa.me/" target="_blank" rel="noreferrer" className="btn" style={{
                                padding: '1rem 2.5rem', fontSize: '1rem', background: 'rgba(37, 211, 102, 0.9)', color: '#fff',
                                border: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem',
                                fontWeight: 700, backdropFilter: 'blur(5px)', textDecoration: 'none'
                            }}>
                                <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* TRUST INDICATORS */}
            <section style={{ background: '#f8f9fa', padding: '3rem 0', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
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
                        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginTop: '0.5rem' }}>Why You're Losing Guests</h2>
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
                                A 5-Star Digital Experience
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
                            TIMELINE: 3-5 WEEKS
                        </span>
                        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginTop: '0.5rem' }}>Your Roadmap to Launch</h2>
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

            {/* TESTIMONIALS */}
            <Testimonials />

            {/* CASE STUDIES / PROJECTS */}
            <section className="section" style={{ background: '#fff' }}>
                <div className="container">
                    <div style={{ marginBottom: '4rem', textAlign: 'center' }}>
                        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>Featured Hospitality Projects</h2>
                    </div>
                    {/* Dynamic Projects */}
                    {loading ? (
                        <div style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <div style={{ width: '30px', height: '30px', border: '2px solid #eee', borderTopColor: 'var(--accent)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
                        </div>
                    ) : (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
                            {projects.map((project) => (
                                <motion.div
                                    key={project.id}
                                    whileHover={{ y: -10 }}
                                    style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', cursor: 'pointer', background: '#fff' }}
                                    onClick={() => window.location.href = `/projects/${project.id}`}
                                >
                                    <div style={{ aspectRatio: '4/3', overflow: 'hidden', position: 'relative', background: project.color || '#f0f0f0' }}>
                                        {project.image && (
                                            <img
                                                src={project.image}
                                                alt={project.title}
                                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                            />
                                        )}
                                    </div>
                                    <div style={{ padding: '2rem' }}>
                                        <span style={{ fontSize: '0.75rem', color: 'var(--accent)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.1em' }}>
                                            {project.category}
                                        </span>
                                        <h3 style={{ marginTop: '0.5rem', fontSize: '1.4rem', fontWeight: 700 }}>{project.title}</h3>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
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
                            Ready to Transform Your <br /> <span style={{ color: 'var(--accent)' }}>Hotel Business?</span>
                        </h2>
                        <p style={{ fontSize: '1.2rem', opacity: 0.7, maxWidth: '600px', margin: '0 auto 3rem' }}>
                            Book a free strategy session. We'll audit your current site and show you how to increase direct bookings.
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
                    </motion.div>
                </div>
            </section>

            <Footer />
        </main>
    );
};

export default HotelsResorts;
