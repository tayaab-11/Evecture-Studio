import Header from '@/components/Header';
import EndCTA from '@/components/sections/EndCTA';
import Services from '@/components/sections/Services';

export default function ServicesPage() {
    return (
        <main style={{ backgroundColor: '#0a0a0a', minHeight: '100vh', color: '#fff' }}>
            <Header variant="light" />
            <section style={{ paddingTop: '180px', paddingBottom: '3rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <div className="container">
                    <span style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.2rem', textTransform: 'uppercase', display: 'block', marginBottom: '1rem' }}>
                        Capabilities
                    </span>
                    <h1 style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', lineHeight: 1.1, marginBottom: '1.5rem', fontWeight: 800 }}>
                        Our Services
                    </h1>
                    <p style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.7)', maxWidth: '600px', lineHeight: 1.6 }}>
                        We blend strategy, design, and technology to build premium brands and digital products that drive results.
                    </p>
                </div>
            </section>
            <Services />
            <EndCTA />
        </main>
    );
}
