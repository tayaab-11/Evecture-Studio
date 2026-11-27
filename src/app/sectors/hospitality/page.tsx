"use client";

import Header from '@/components/Header';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Hotel, Coffee, Plane, Ticket, Star, Users, Map } from 'lucide-react';
import Footer from '@/components/Footer';

const subSectors = [
    {
        title: "Hotels & Resorts",
        description: "Luxury booking experiences, virtual tours, and guest management systems.",
        icon: <Hotel className="w-8 h-8" />,
        link: "/sectors/hospitality/hotels-resorts",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80"
    },
    {
        title: "Restaurants & Cafés",
        description: "Digital menus, reservation platforms, and brand storytelling.",
        icon: <Coffee className="w-8 h-8" />,
        link: "/sectors/hospitality/restaurants-cafes",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80"
    },
    {
        title: "Travel & Tourism",
        description: "Inspiring travel portals and seamless itinerary planning tools.",
        icon: <Plane className="w-8 h-8" />,
        link: "/sectors/hospitality/travel-tourism",
        image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80"
    },
    {
        title: "Events & Venues",
        description: "Event showcases, ticketing integration, and interactive venue maps.",
        icon: <Ticket className="w-8 h-8" />,
        link: "/sectors/hospitality/events-venues",
        image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80"
    }
];

const features = [
    {
        title: "Guest-Centric Design",
        description: "We prioritize the user journey, ensuring every digital touchpoint feels personal and welcoming.",
        icon: <Users className="w-6 h-6" />
    },
    {
        title: "Immersive Visuals",
        description: "High-quality imagery and video integration that transport users to your destination before they even arrive.",
        icon: <Map className="w-6 h-6" />
    },
    {
        title: "Premium Experience",
        description: "Digital solutions that reflect the luxury and attention to detail of your physical establishment.",
        icon: <Star className="w-6 h-6" />
    }
];

const Hospitality = () => {
    return (
        <main>
            {/* SEO Meta */}
            

            {/* Background Grid Lines */}
            <div className="grid-bg">
                <div className="grid-line" />
                <div className="grid-line" />
                <div className="grid-line" />
                <div className="grid-line" />
            </div>

            <Header variant="dark" />

            {/* Hero */}
            <section className="section" style={{ background: '#fff', paddingTop: '160px', minHeight: '100vh', paddingBottom: '0' }}>
                <div className="container">
                    <div style={{ maxWidth: '900px', marginBottom: '4rem' }}>
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <span style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.2rem', textTransform: 'uppercase' }}>
                                Sector / Premium Experiences
                            </span>
                            <h1 style={{ fontSize: 'clamp(3rem, 10vw, 5.5rem)', marginTop: '1.5rem', lineHeight: 1.05, letterSpacing: '-0.02em' }}>
                                Hospitality
                            </h1>
                            <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginTop: '2.5rem', lineHeight: 1.6, maxWidth: '700px' }}>
                                From boutique hotels to world-class resorts, we create digital experiences that reflect the luxury and comfort of your physical spaces. Our solutions focus on seamless bookings, immersive visuals, and guest-centric design.
                            </p>
                        </motion.div>
                    </div>

                    {/* Hero Image */}
                    <motion.div
                        initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
                        animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                        style={{
                            width: '100%',
                            aspectRatio: '21/9',
                            borderRadius: '4px',
                            overflow: 'hidden',
                            marginBottom: '8rem',
                            background: '#f0f0f0',
                            position: 'relative'
                        }}
                    >
                        <img
                            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80"
                            alt="Luxury hospitality interior"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    </motion.div>

                    {/* Sub-Sectors Grid */}
                    <div style={{ marginBottom: '10rem' }}>
                        <div style={{ marginBottom: '4rem' }}>
                            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.1, marginBottom: '1.5rem' }}>Specialized Areas</h2>
                            <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', fontSize: '1.1rem' }}>
                                We offer tailored digital solutions across the hospitality spectrum. Explore our specialized services.
                            </p>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
                            {subSectors.map((sector, index) => (
                                <Link href={sector.link}
                                    key={index}
                                    style={{ textDecoration: 'none', color: 'inherit' }}
                                >
                                    <motion.div
                                        whileHover={{ y: -10 }}
                                        transition={{ duration: 0.3 }}
                                        style={{
                                            background: '#fff',
                                            border: '1px solid #eee',
                                            borderRadius: '8px',
                                            overflow: 'hidden',
                                            height: '100%',
                                            display: 'flex',
                                            flexDirection: 'column'
                                        }}
                                    >
                                        <div style={{ height: '200px', overflow: 'hidden' }}>
                                            <img
                                                src={sector.image}
                                                alt={sector.title}
                                                loading="lazy"
                                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                            />
                                        </div>
                                        <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                            <div style={{ color: 'var(--accent)', marginBottom: '1rem' }}>
                                                {sector.icon}
                                            </div>
                                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{sector.title}</h3>
                                            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '2rem', flex: 1 }}>
                                                {sector.description}
                                            </p>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, fontSize: '0.9rem' }}>
                                                Learn More <ArrowRight size={16} />
                                            </div>
                                        </div>
                                    </motion.div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Why Choose Us / Features */}
                    <div style={{ marginBottom: '8rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>
                        <div style={{ paddingRight: '2rem' }}>
                            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.1, marginBottom: '2rem' }}>Based on a Foundation of Excellence</h2>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.6 }}>
                                In the hospitality industry, every detail matters. We bring that same level of meticulous attention to your digital presence.
                            </p>
                        </div>
                        <div style={{ display: 'grid', gap: '3rem' }}>
                            {features.map((feature, index) => (
                                <div key={index} style={{ display: 'flex', gap: '1.5rem' }}>
                                    <div style={{
                                        width: '50px',
                                        height: '50px',
                                        borderRadius: '50%',
                                        background: 'var(--accent-light, #f0f0f0)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'var(--accent)',
                                        flexShrink: 0
                                    }}>
                                        {feature.icon}
                                    </div>
                                    <div>
                                        <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{feature.title}</h4>
                                        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{feature.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA + Footer */}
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
        </main>
    );
};

export default Hospitality;
