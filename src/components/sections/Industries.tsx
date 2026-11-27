"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const ecomImg = "https://images.unsplash.com/photo-1586880244406-556ebe35f282?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

const industryList = [
    {
        id: '01',
        title: 'Hospitality',
        description: 'Bespoke digital experiences for hotels, resorts, and premium restaurants.',
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1740&auto=format&fit=crop",
        link: '/sectors/hospitality'
    },
    {
        id: '02',
        title: 'Professional Services',
        description: 'Building authority for law firms, consultancies, and financial institutions.',
        image: "https://images.unsplash.com/photo-1547321568-f2e8dbaa32d1?q=80&w=1734&auto=format&fit=crop",
        link: '/sectors/professional-services'
    },
    {
        id: '03',
        title: 'Home Services',
        description: 'High-converting websites for HVAC, plumbing, and specialty trades.',
        image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1738&auto=format&fit=crop",
        link: '/sectors/local-services'
    },
    {
        id: '04',
        title: 'E-commerce',
        description: 'User-friendly shopping flows that drive sales and brand growth.',
        image: ecomImg,
        link: '/sectors/e-commerce'
    }
];

const Industries = () => {
    const router = useRouter();
    const [activeIndex, setActiveIndex] = useState(0);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth <= 900);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    return (
        <section className="section" style={{ background: '#fff', borderTop: '1px solid rgba(0,0,0,0.05)' }}>
            <div className="container">
                <div style={{ marginBottom: '4rem', textAlign: 'left' }}>
                    <span style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.2rem', textTransform: 'uppercase' }}>
                        03 / Industries
                    </span>
                    <h2 style={{ fontSize: 'clamp(1.8rem, 5vw, 2.8rem)', marginTop: '1rem', lineHeight: 1.1 }}>
                        Sectors We Serve
                    </h2>
                </div>

                <div className="industries-accordion">
                    {industryList.map((item, index) => {
                        const isActive = activeIndex === index;
                        // On mobile, all items behave as if "active" for content visibility, but we handle layout via CSS
                        const showExpanded = isMobile || isActive;

                        return (
                            <motion.div
                                key={index}
                                className={`accordion-item ${isActive ? 'active' : ''}`}
                                onMouseEnter={() => !isMobile && setActiveIndex(index)}
                                onClick={() => router.push(item.link)}
                                initial={false}
                                animate={{
                                    flex: isMobile ? 'none' : (isActive ? 3 : 1)
                                }}
                                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} // Smooth spring-like ease
                            >
                                {/* Background Image Wrapper */}
                                <div
                                    className="accordion-img-wrapper"
                                    style={{
                                        opacity: showExpanded ? 1 : 0,
                                        transition: 'opacity 0.6s ease' // Smooth fade
                                    }}
                                >
                                    <div className="overlay" />
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        style={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover'
                                        }}
                                    />
                                </div>

                                {/* Content */}
                                <div className="content-wrapper">
                                    <div className="header-row">
                                        <span className="industry-id" style={{ color: isActive ? '#fff' : 'var(--accent)', opacity: isActive ? 1 : 0.8 }}>
                                            {item.id}
                                        </span>
                                        <motion.div
                                            initial={false}
                                            animate={{ opacity: isActive ? 1 : 0, scale: isActive ? 1 : 0.8 }}
                                            transition={{ duration: 0.3 }}
                                            style={{ color: '#fff' }}
                                        >
                                            <ArrowUpRight size={20} />
                                        </motion.div>
                                    </div>

                                    <div className="text-container">
                                        {/* Vertical Title (Only visible when collapsed on desktop) */}
                                        <div
                                            className="vertical-title-wrapper"
                                            style={{
                                                opacity: (!isMobile && !isActive) ? 1 : 0,
                                                pointerEvents: (!isMobile && !isActive) ? 'auto' : 'none'
                                            }}
                                        >
                                            <h3 className="vertical-title">{item.title}</h3>
                                        </div>

                                        {/* Expanded Content (Horizontal Title + Desc) */}
                                        <div
                                            className="expanded-content"
                                            style={{
                                                opacity: showExpanded ? 1 : 0,
                                                transform: showExpanded ? 'translateY(0)' : 'translateY(20px)',
                                                transition: 'opacity 0.5s ease 0.1s, transform 0.5s ease 0.1s', // slight delay
                                                pointerEvents: showExpanded ? 'auto' : 'none'
                                            }}
                                        >
                                            <h3 className="horizontal-title">{item.title}</h3>
                                            <p className="industry-desc">{item.description}</p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            <style>{`
                .industries-accordion {
                    display: flex;
                    height: 450px;
                    gap: 1px;
                    background: rgba(0,0,0,0.1);
                    border: 1px solid rgba(0,0,0,0.1);
                }
                
                .accordion-item {
                    position: relative;
                    background: #fff;
                    overflow: hidden;
                    cursor: pointer;
                    display: flex;
                    flex-direction: column;
                }

                .accordion-item:not(.active):hover {
                    background: #f9f9f9;
                }

                .accordion-img-wrapper {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    z-index: 0;
                }

                .accordion-img-wrapper .overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0,0,0,0.4);
                    z-index: 1;
                }

                .content-wrapper {
                    position: relative;
                    z-index: 10;
                    padding: 2rem;
                    height: 100%;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                }

                .header-row {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    width: 100%;
                }

                .industry-id {
                    font-size: 0.9rem;
                    font-weight: 600;
                    transition: color 0.3s ease, opacity 0.3s ease;
                }

                .text-container {
                    position: relative;
                    width: 100%;
                    min-height: 100px; /* consistent space */
                }

                .vertical-title-wrapper {
                     position: absolute;
                     bottom: 0;
                     left: 0;
                     width: 100%;
                     transform-origin: bottom left;
                     transition: opacity 0.3s ease;
                }

                .vertical-title {
                    font-size: 1.5rem;
                    font-weight: 600;
                    color: #141412;
                    writing-mode: vertical-lr;
                    transform: rotate(180deg);
                    white-space: nowrap;
                    margin: 0;
                }

                .expanded-content {
                    position: relative; /* Takes up flow */
                    display: flex;
                    flex-direction: column;
                    gap: 0.5rem;
                }

                .horizontal-title {
                    font-size: 1.75rem;
                    font-weight: 600;
                    color: #fff;
                    margin: 0;
                    line-height: 1.1;
                }

                .industry-desc {
                    font-size: 1rem;
                    color: rgba(255,255,255,0.9);
                    line-height: 1.6;
                    max-width: 400px;
                    margin: 0;
                }

                /* Mobile Layout */
                @media (max-width: 900px) {
                    .industries-accordion {
                        flex-direction: column;
                        height: auto;
                        gap: 3rem;
                        background: transparent;
                        border: none;
                    }
                    
                    .accordion-item {
                        height: auto !important;
                        border-radius: 0;
                        flex: none !important;
                        width: 100%;
                        background: transparent;
                        border-bottom: 1px solid rgba(0,0,0,0.1);
                        padding-bottom: 2rem;
                    }

                    .accordion-item:not(.active):hover {
                         background: transparent;
                    }
                    
                    /* Image Block */
                    .accordion-img-wrapper {
                        position: relative !important;
                        height: 250px !important;
                        margin-bottom: 1.5rem;
                        opacity: 1 !important;
                        border-radius: 4px;
                        overflow: hidden;
                    }
                    
                    .accordion-img-wrapper .overlay {
                        display: none;
                    }
                    
                    .content-wrapper {
                        padding: 0;
                        height: auto;
                        display: block;
                    }

                    .header-row { 
                        margin-bottom: 0.5rem !important;
                        justify-content: flex-start !important;
                    }

                    .industry-id {
                        color: var(--accent) !important;
                        opacity: 1 !important;
                        margin-bottom: 0.5rem;
                        display: block;
                    }

                    /* Disable positioning logic used for desktop animation */
                    .text-container { min-height: auto; }
                    .vertical-title-wrapper { display: none; }
                    
                    .expanded-content {
                        opacity: 1 !important;
                        transform: none !important;
                    }

                    .horizontal-title {
                        color: #141412 !important;
                        font-size: 1.75rem !important;
                        margin-bottom: 1rem !important;
                    }

                    .industry-desc {
                        color: var(--text-secondary) !important;
                        max-width: 100% !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default Industries;
