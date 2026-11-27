import Header from '@/components/Header';
import EndCTA from '@/components/sections/EndCTA';
import Industries from '@/components/sections/Industries';

export default function IndustriesPage() {
    return (
        <main style={{ backgroundColor: '#fff', minHeight: '100vh', color: '#141412' }}>
            <Header variant="dark" />
            <section style={{ paddingTop: '180px', paddingBottom: '3rem', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                <div className="container">
                    <span style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.2rem', textTransform: 'uppercase', display: 'block', marginBottom: '1rem' }}>
                        Expertise
                    </span>
                    <h1 style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', lineHeight: 1.1, marginBottom: '1.5rem', fontWeight: 800 }}>
                        Industries We Serve
                    </h1>
                    <p style={{ fontSize: '1.2rem', color: 'rgba(0,0,0,0.7)', maxWidth: '600px', lineHeight: 1.6 }}>
                        We've helped businesses across various sectors achieve sustainable growth through premium digital experiences.
                    </p>
                </div>
            </section>
            <div style={{ paddingTop: '3rem' }}>
                <Industries />
            </div>
            <EndCTA />
        </main>
    );
}
