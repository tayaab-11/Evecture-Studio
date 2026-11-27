import Header from '@/components/Header';
import EndCTA from '@/components/sections/EndCTA';
import Link from 'next/link';

const Sitemap = () => {
    const sitemapLinks = [
        {
            category: "Main Pages",
            links: [
                { name: "Home", href: "/" },
                { name: "About", href: "/#about" },
                { name: "Services", href: "/#services" },
                { name: "Process", href: "/#process" },
                { name: "Contact", href: "/contact" },
                { name: "Start a Project", href: "/project-enquiry" },
            ]
        },
        {
            category: "Work & Insights",
            links: [
                { name: "Showcase", href: "/projects" },
                { name: "Insights / Blog", href: "/blog" },
            ]
        },
        {
            category: "Sectors We Serve",
            links: [
                { name: "Hospitality", href: "/sectors/hospitality" },
                { name: "— Travel & Tourism", href: "/sectors/hospitality/travel-tourism" },
                { name: "— Hotels & Resorts", href: "/sectors/hospitality/hotels-resorts" },
                { name: "— Restaurants & Cafés", href: "/sectors/hospitality/restaurants-cafes" },
                { name: "— Events & Venues", href: "/sectors/hospitality/events-venues" },
                { name: "Professional Services", href: "/sectors/professional-services" },
                { name: "Local Services", href: "/sectors/local-services" },
                { name: "Education", href: "/sectors/education" },
                { name: "E-Commerce", href: "/sectors/e-commerce" },
            ]
        },
        {
            category: "Legal",
            links: [
                { name: "Privacy Policy", href: "/privacy" },
                { name: "Terms of Service", href: "/terms" },
            ]
        }
    ];

    return (
        <main>
            <Header variant="dark" />
            <section className="section" style={{ background: '#fff', paddingTop: '150px' }}>
                <div className="container" style={{ maxWidth: '1000px' }}>
                    <div style={{ marginBottom: '5rem' }}>
                        <div>
                            <span style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.2rem', textTransform: 'uppercase' }}>
                                Navigation
                            </span>
                            <h1 style={{ fontSize: 'clamp(3rem, 8vw, 4.5rem)', marginTop: '1rem', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
                                Sitemap
                            </h1>
                            <p style={{ marginTop: '1.5rem', fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                                A complete overview of Evecture Studio's digital presence.
                            </p>
                        </div>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '4rem 2rem'
                    }}>
                        {sitemapLinks.map((section, idx) => (
                            <div
                                key={section.category}
                            >
                                <h3 style={{
                                    fontSize: '1.25rem',
                                    marginBottom: '1.5rem',
                                    borderBottom: '1px solid rgba(0,0,0,0.1)',
                                    paddingBottom: '0.5rem',
                                    fontWeight: 600
                                }}>
                                    {section.category}
                                </h3>
                                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                    {section.links.map((link) => (
                                        <li key={link.name}>
                                            <Link
                                                href={link.href}
                                                className="sitemap-link"
                                                style={{
                                                    textDecoration: 'none',
                                                    color: 'var(--text-secondary)',
                                                    fontSize: '1rem',
                                                    transition: 'color 0.3s ease',
                                                }}
                                            >
                                                {link.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <style>{`
                .sitemap-link:hover {
                    color: var(--accent) !important;
                }
            `}</style>
            <EndCTA />
        </main>
    );
};

export default Sitemap;
