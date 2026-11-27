"use client";


import { motion } from 'framer-motion';
import { useState } from 'react';
import Header from '@/components/Header';
import EndCTA from '@/components/sections/EndCTA';
import { isSupabaseConfigured, submitOnboardingForm } from '@/lib/supabase';

const Contact = () => {
    const [formData, setFormData] = useState({
        full_name: '',
        email: '',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

    const updateField = (field: keyof typeof formData, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        setSubmitStatus(null);
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setSubmitStatus(null);

        if (!isSupabaseConfigured()) {
            setSubmitStatus({ type: 'error', message: 'The form is temporarily unavailable. Please try again later.' });
            return;
        }

        setIsSubmitting(true);

        try {
            const emailData = new FormData();
            emailData.append('name', formData.full_name);
            emailData.append('email', formData.email);
            emailData.append('message', formData.message);
            emailData.append('_subject', 'New contact form message');
            emailData.append('_template', 'table');
            emailData.append('_captcha', 'false');

            const [databaseResult, emailResponse] = await Promise.all([
                submitOnboardingForm({
                    full_name: formData.full_name,
                    company: '',
                    email: formData.email,
                    project_type: 'General Contact',
                    budget: 'Not specified',
                    phone: '',
                    description: formData.message,
                }),
                fetch('https://formsubmit.co/ajax/mursaleen@evecture.com', {
                    method: 'POST',
                    body: emailData,
                }),
            ]);

            if (!databaseResult.success || !emailResponse.ok) {
                throw new Error('One or more submissions failed');
            }

            setFormData({ full_name: '', email: '', message: '' });
            setSubmitStatus({ type: 'success', message: 'Message sent.' });
        } catch {
            setSubmitStatus({ type: 'error', message: 'Unable to send your message. Please try again.' });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main style={{ minHeight: '100vh', background: '#fff' }}>
            <Header />
            <div className="grid-bg">
                {[1, 2, 3, 4].map(i => <div key={i} className="grid-line" />)}
            </div>

            <div className="container" style={{ padding: '150px 20px 100px' }}>
                <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'start' }}>
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.2rem', textTransform: 'uppercase' }}>
                            Contact Us
                        </span>
                        <h1 style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', lineHeight: 0.9, marginTop: '1.5rem', marginBottom: '3rem' }}>
                            Let's start <br /> something <br /> <span style={{ color: 'var(--accent)' }}>New.</span>
                        </h1>
                        <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '400px', lineHeight: 1.6 }}>
                            Have a vision you want to bring to life? We'd love to hear from you. Drop us a line or visit our studio.
                        </p>

                        <div style={{ marginTop: '4rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <div>
                                <h4 className="form-label" style={{ opacity: 0.4 }}>Email Us</h4>
                                <a href="mailto:hello@evecture.studio" style={{ fontSize: '1.2rem', fontWeight: 600, display: 'block', marginBottom: '1.5rem' }}>hello@evecture.studio</a>

                                <h4 className="form-label" style={{ opacity: 0.4, marginTop: '2rem' }}>Call Us</h4>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <a href="tel:+919070900680" style={{ fontSize: '1.2rem', fontWeight: 600 }}>+91-9070900680</a>
                                    <a href="tel:+919796800680" style={{ fontSize: '1.2rem', fontWeight: 600 }}>+91-9796800680</a>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        style={{ background: '#141412', padding: '4rem', color: '#fff' }}
                        className="contact-card"
                    >
                        <form
                            action="https://formsubmit.co/mursaleen@evecture.com"
                            method="POST"
                            onSubmit={handleSubmit}
                            style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}
                        >
                            <input type="hidden" name="_subject" value="New contact form message" />
                            <input type="hidden" name="_template" value="table" />
                            <input type="hidden" name="_captcha" value="false" />
                            <FormGroup label="Full Name" dark>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="John Doe"
                                    className="form-input-premium dark"
                                    value={formData.full_name}
                                    onChange={e => updateField('full_name', e.target.value)}
                                    required
                                />
                            </FormGroup>
                            <FormGroup label="Email Address" dark>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="john@example.com"
                                    className="form-input-premium dark"
                                    value={formData.email}
                                    onChange={e => updateField('email', e.target.value)}
                                    required
                                />
                            </FormGroup>
                            <FormGroup label="Your Message" dark>
                                <textarea
                                    name="message"
                                    placeholder="Tell us about your project..."
                                    rows={4}
                                    className="form-input-premium dark"
                                    style={{ resize: 'none' }}
                                    value={formData.message}
                                    onChange={e => updateField('message', e.target.value)}
                                    required
                                />
                            </FormGroup>
                            <button type="submit" className="btn btn-light" style={{ width: '100%', padding: '1.2rem' }} disabled={isSubmitting}>
                                {isSubmitting ? 'Sending...' : 'Send Message'}
                            </button>
                            {submitStatus && (
                                <p
                                    role="status"
                                    style={{
                                        color: submitStatus.type === 'success' ? 'var(--accent)' : '#ff8d83',
                                        fontSize: '0.9rem',
                                        margin: '-1.5rem 0 0',
                                        textAlign: 'center',
                                    }}
                                >
                                    {submitStatus.message}
                                </p>
                            )}
                        </form>
                    </motion.div>
                </div>
            </div>

            <EndCTA />
            <style>{`
                @media (max-width: 991px) {
                    .contact-grid { 
                        grid-template-columns: 1fr !important; 
                        gap: 4rem !important; 
                    }
                    .contact-card { 
                        padding: 2.5rem !important; 
                    }
                }
            `}</style>
        </main>
    );
};

const FormGroup = ({ label, children, dark }: { label: string, children: React.ReactNode, dark?: boolean }) => (
    <div className="form-group">
        <label className="form-label" style={{ opacity: 0.5, color: dark ? '#fff' : undefined }}>{label}</label>
        {children}
    </div>
);

export default Contact;
