import Header from '@/components/Header';
import EndCTA from '@/components/sections/EndCTA';
import Process from '@/components/sections/Process';

export default function ProcessPage() {
    return (
        <main style={{ backgroundColor: '#fcfcfc', minHeight: '100vh', color: '#141412' }}>
            <Header variant="dark" />
            <section style={{ paddingTop: '180px', paddingBottom: '3rem', borderBottom: '1px solid rgba(0,0,0,0.05)', backgroundColor: '#fff' }}>
                <div className="container">
                    <span style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.2rem', textTransform: 'uppercase', display: 'block', marginBottom: '1rem' }}>
                        Methodology
                    </span>
                    <h1 style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', lineHeight: 1.1, marginBottom: '1.5rem', fontWeight: 800 }}>
                        Our Process
                    </h1>
                    <p style={{ fontSize: '1.2rem', color: 'rgba(0,0,0,0.7)', maxWidth: '600px', lineHeight: 1.6 }}>
                        A proven methodology focused on deep collaboration, strategic thinking, and flawless execution.
                    </p>
                </div>
            </section>
            <Process />
            <EndCTA />
        </main>
    );
}
