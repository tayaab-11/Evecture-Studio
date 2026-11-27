import Header from '@/components/Header';
import EndCTA from '@/components/sections/EndCTA';

const TermsOfService = () => {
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
                                Terms of Service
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
                        <h2 style={{ fontSize: '1.75rem', color: 'var(--text-primary)', marginTop: '3rem', marginBottom: '1.5rem' }}>1. Agreement to Terms</h2>
                        <p style={{ marginBottom: '1.5rem' }}>
                            By accessing our website and using our services at Evecture Studio, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any part of these terms, you are prohibited from using or accessing this site.
                        </p>

                        <h2 style={{ fontSize: '1.75rem', color: 'var(--text-primary)', marginTop: '3rem', marginBottom: '1.5rem' }}>2. Intellectual Property Rights</h2>
                        <p style={{ marginBottom: '1.5rem' }}>
                            Other than the content you own, under these Terms, Evecture Studio and/or its licensors own all the intellectual property rights and materials contained in this Website. You are granted a limited license only for purposes of viewing the material contained on this Website.
                        </p>

                        <h2 style={{ fontSize: '1.75rem', color: 'var(--text-primary)', marginTop: '3rem', marginBottom: '1.5rem' }}>3. Restrictions</h2>
                        <p style={{ marginBottom: '1.5rem' }}>
                            You are specifically restricted from all of the following:
                        </p>
                        <ul style={{ marginBottom: '1.5rem', paddingLeft: '1.5rem' }}>
                            <li style={{ marginBottom: '0.5rem' }}>Publishing any Website material in any other media without credit or permission.</li>
                            <li style={{ marginBottom: '0.5rem' }}>Selling, sublicensing and/or otherwise commercializing any Website material.</li>
                            <li style={{ marginBottom: '0.5rem' }}>Using this Website in any way that is or may be damaging to this Website.</li>
                            <li style={{ marginBottom: '0.5rem' }}>Using this Website contrary to applicable laws and regulations.</li>
                        </ul>

                        <h2 style={{ fontSize: '1.75rem', color: 'var(--text-primary)', marginTop: '3rem', marginBottom: '1.5rem' }}>4. Limitation of Liability</h2>
                        <p style={{ marginBottom: '1.5rem' }}>
                            In no event shall Evecture Studio, nor any of its officers, directors and employees, be held liable for anything arising out of or in any way connected with your use of this Website whether such liability is under contract. Evecture Studio, including its officers, directors and employees shall not be held liable for any indirect, consequential or special liability arising out of or in any way related to your use of this Website.
                        </p>

                        <h2 style={{ fontSize: '1.75rem', color: 'var(--text-primary)', marginTop: '3rem', marginBottom: '1.5rem' }}>5. Revisions and Modifications</h2>
                        <p style={{ marginBottom: '1.5rem' }}>
                            Evecture Studio may revise these Terms of Service for its website at any time without notice. By using this website you are agreeing to be bound by the then current version of these Terms of Service.
                        </p>
                    </div>
                </div>
            </section>
            <EndCTA />
        </main>
    );
};

export default TermsOfService;
