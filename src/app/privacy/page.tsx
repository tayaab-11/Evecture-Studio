import Header from '@/components/Header';
import EndCTA from '@/components/sections/EndCTA';

const PrivacyPolicy = () => {
    return (
        <main>
            <Header variant="dark" />
            <section className="section" style={{ background: '#fff', paddingTop: '150px' }}>
                <div className="container" style={{ maxWidth: '800px' }}>
                    <div style={{ marginBottom: '4rem' }}>
                        <div>
                            <span style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.2rem', textTransform: 'uppercase' }}>
                                Legal
                            </span>
                            <h1 style={{ fontSize: 'clamp(3rem, 8vw, 4.5rem)', marginTop: '1rem', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
                                Privacy Policy
                            </h1>
                            <p style={{ marginTop: '1.5rem', fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                                Last updated: March 10, 2026
                            </p>
                        </div>
                    </div>

                    <div
                        className="legal-content"
                        style={{ fontSize: '1.15rem', lineHeight: 1.8, color: 'var(--text-secondary)' }}
                    >
                        <h2 style={{ fontSize: '1.75rem', color: 'var(--text-primary)', marginTop: '3rem', marginBottom: '1.5rem' }}>1. Introduction</h2>
                        <p style={{ marginBottom: '1.5rem' }}>
                            Welcome to Evecture Studio ("we," "our," or "us"). We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.
                        </p>

                        <h2 style={{ fontSize: '1.75rem', color: 'var(--text-primary)', marginTop: '3rem', marginBottom: '1.5rem' }}>2. Data We Collect</h2>
                        <p style={{ marginBottom: '1.5rem' }}>
                            We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:
                        </p>
                        <ul style={{ marginBottom: '1.5rem', paddingLeft: '1.5rem' }}>
                            <li style={{ marginBottom: '0.5rem' }}><strong>Identity Data</strong> includes first name, last name, username or similar identifier.</li>
                            <li style={{ marginBottom: '0.5rem' }}><strong>Contact Data</strong> includes email address and telephone numbers.</li>
                            <li style={{ marginBottom: '0.5rem' }}><strong>Technical Data</strong> includes internet protocol (IP) address, your login data, browser type and version.</li>
                            <li style={{ marginBottom: '0.5rem' }}><strong>Usage Data</strong> includes information about how you use our website, products and services.</li>
                        </ul>

                        <h2 style={{ fontSize: '1.75rem', color: 'var(--text-primary)', marginTop: '3rem', marginBottom: '1.5rem' }}>3. How We Use Your Data</h2>
                        <p style={{ marginBottom: '1.5rem' }}>
                            We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
                        </p>
                        <ul style={{ marginBottom: '1.5rem', paddingLeft: '1.5rem' }}>
                            <li style={{ marginBottom: '0.5rem' }}>Where we need to perform the contract we are about to enter into or have entered into with you.</li>
                            <li style={{ marginBottom: '0.5rem' }}>Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
                            <li style={{ marginBottom: '0.5rem' }}>Where we need to comply with a legal obligation.</li>
                        </ul>

                        <h2 style={{ fontSize: '1.75rem', color: 'var(--text-primary)', marginTop: '3rem', marginBottom: '1.5rem' }}>4. Data Security</h2>
                        <p style={{ marginBottom: '1.5rem' }}>
                            We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered or disclosed.
                        </p>

                        <h2 style={{ fontSize: '1.75rem', color: 'var(--text-primary)', marginTop: '3rem', marginBottom: '1.5rem' }}>5. Contact Us</h2>
                        <p style={{ marginBottom: '1.5rem' }}>
                            If you have any questions about this privacy policy or our privacy practices, please contact us at: <a href="mailto:hello@evecture.studio" style={{ color: 'var(--accent)', textDecoration: 'none' }}>hello@evecture.studio</a>.
                        </p>
                    </div>
                </div>
            </section>
            <EndCTA />
        </main>
    );
};

export default PrivacyPolicy;
