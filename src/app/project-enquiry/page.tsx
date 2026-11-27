"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Header from '@/components/Header';
import EndCTA from '@/components/sections/EndCTA';
import { submitOnboardingForm, isSupabaseConfigured } from '@/lib/supabase';
import { checkRateLimit, recordSubmission } from '@/lib/rateLimit';
import { executeRecaptcha, verifyRecaptchaToken, isRecaptchaConfigured } from '@/lib/recaptcha';
import { AlertCircle, CheckCircle, Loader2 } from 'lucide-react';
import type { OnboardingSubmission } from '@/types';

type FormErrors = Partial<Record<keyof OnboardingSubmission, string>>;

const ProjectEnquiry = () => {
    const [step, setStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);
    const [errors, setErrors] = useState<FormErrors>({});
    const [formData, setFormData] = useState<OnboardingSubmission>({
        full_name: '',
        company: '',
        email: '',
        project_type: '',
        budget: 'under $2k',
        phone: '',
        description: ''
    });

    const validateStep1 = (): boolean => {
        const newErrors: FormErrors = {};
        if (!formData.full_name?.trim()) newErrors.full_name = 'Please enter your name';
        if (formData.email?.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }
        if (!formData.phone?.trim()) {
            newErrors.phone = 'Please enter your phone number';
        } else if (!/^\+?[\d\s-]{10,}$/.test(formData.phone)) {
            newErrors.phone = 'Please enter a valid phone number';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const validateStep2 = (): boolean => {
        const newErrors: FormErrors = {};
        if (!formData.project_type) newErrors.project_type = 'Please select a type';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const validateStep3 = (): boolean => {
        const newErrors: FormErrors = {};
        if (!formData.budget) newErrors.budget = 'Required';
        if (!formData.description?.trim() || formData.description.length < 20) {
            newErrors.description = 'Provide at least 20 characters';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleNext = () => {
        if (step === 1 && !validateStep1()) return;
        if (step === 2 && !validateStep2()) return;
        setStep(prev => prev + 1);
    };

    const handleSubmit = async () => {
        if (!validateStep3()) return;

        const rateLimit = checkRateLimit();
        if (rateLimit.isLimited) {
            setSubmitError(rateLimit.message || 'Rate limit exceeded');
            return;
        }

        setIsSubmitting(true);
        setSubmitError(null);

        if (isRecaptchaConfigured()) {
            const token = await executeRecaptcha('onboarding_submit');
            if (!(await verifyRecaptchaToken(token))) {
                setIsSubmitting(false);
                setSubmitError('Verification failed');
                return;
            }
        }

        if (!isSupabaseConfigured()) {
            recordSubmission();
            setTimeout(() => { setIsSubmitting(false); setStep(4); }, 1500);
            return;
        }

        const result = await submitOnboardingForm(formData);
        setIsSubmitting(false);

        if (result.success) {
            recordSubmission();
            setStep(4);
        } else {
            setSubmitError(result.error || 'Submission failed');
        }
    };

    const updateField = (field: keyof OnboardingSubmission, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
    };

    const [projects, setProjects] = useState<string[]>([]);
    const [customProject, setCustomProject] = useState('');

    useEffect(() => {
        const formatSelection = (items: string[], custom: string) => {
            return items.map(i => i === 'Other' && custom ? `Other: ${custom}` : i).join(', ');
        };
        updateField('project_type', formatSelection(projects, customProject));
    }, [projects, customProject]);

    return (
        <main style={{ minHeight: '100vh', background: '#fff' }}>
            <Header />
            <div className="grid-bg">
                {[1, 2, 3, 4].map(i => <div key={i} className="grid-line" />)}
            </div>

            <div className="container" style={{ padding: '150px 20px 100px', minHeight: '80vh', display: 'flex', flexDirection: 'column' }}>
                <div style={{ maxWidth: '800px', margin: '0 auto 4rem', width: '100%' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <span className="form-label">Step {Math.min(step, 3)} of 3</span>
                        <span className="form-label" style={{ opacity: 0.5 }}>
                            {['Introduction', 'Project Scope', 'Description', 'Complete'][step - 1]}
                        </span>
                    </div>
                    <div style={{ height: '2px', background: 'rgba(0,0,0,0.1)', width: '100%' }}>
                        <motion.div
                            animate={{ width: `${(Math.min(step, 3) / 3) * 100}%` }}
                            style={{ height: '100%', background: 'var(--accent)' }}
                        />
                    </div>
                </div>

                <div style={{ maxWidth: '800px', margin: '0 auto', width: '100%', flex: 1 }}>
                    <AnimatePresence mode='wait'>
                        {step === 1 && (
                            <motion.div key="s1" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                                <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.1, marginBottom: '2rem' }}>
                                    Let's get to know <span style={{ color: 'var(--accent)' }}>you.</span>
                                </h1>
                                <div style={{ display: 'grid', gap: '2rem' }}>
                                    <FormGroup label="Name" error={errors.full_name}>
                                        <input className="form-input-premium" placeholder="John Doe" value={formData.full_name} onChange={e => updateField('full_name', e.target.value)} autoFocus />
                                    </FormGroup>
                                    <FormGroup label="Phone Number" error={errors.phone}>
                                        <input className="form-input-premium" type="tel" placeholder="+1 (555) 000-0000" value={formData.phone} onChange={e => updateField('phone', e.target.value)} />
                                    </FormGroup>
                                    <FormGroup label="Email" error={errors.email}>
                                        <input className="form-input-premium" type="email" placeholder="john@example.com" value={formData.email} onChange={e => updateField('email', e.target.value)} />
                                    </FormGroup>
                                </div>
                                <div style={{ marginTop: '3rem', display: 'flex', justifyContent: 'flex-end' }}>
                                    <button className="btn btn-dark" onClick={handleNext}>Next Step</button>
                                </div>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div key="s2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                                <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.1, marginBottom: '2rem' }}>
                                    What are we <span style={{ color: 'var(--accent)' }}>building?</span>
                                </h1>
                                {errors.project_type && <ErrorMessage message={errors.project_type} />}
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
                                    {['E-commerce Platform', 'Website', 'Web Application', 'Brand Identity', 'UI/UX Design', 'Other'].map(type => (
                                        <div key={type} className={`option-card ${projects.includes(type) ? 'active' : ''}`}
                                            onClick={() => setProjects(prev => prev.includes(type) ? prev.filter(p => p !== type) : [...prev, type])}
                                            style={{ cursor: 'pointer', flexDirection: 'column', alignItems: 'flex-start', gap: '1rem' }}
                                        >
                                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                                                <span style={{ fontSize: '1.2rem', fontWeight: 600 }}>{type}</span>
                                            </div>
                                            {type === 'Other' && projects.includes('Other') && (
                                                <input
                                                    className="form-input-premium"
                                                    style={{ fontSize: '0.9rem', padding: '0.5rem', marginTop: '0.5rem' }}
                                                    placeholder="Tell us more..."
                                                    value={customProject}
                                                    onChange={(e) => setCustomProject(e.target.value)}
                                                    onClick={(e) => e.stopPropagation()}
                                                    autoFocus
                                                />
                                            )}
                                        </div>
                                    ))}
                                </div>
                                <div style={{ marginTop: '3rem', display: 'flex', justifyContent: 'space-between' }}>
                                    <button className="btn" onClick={() => setStep(1)}>Back</button>
                                    <button className="btn btn-dark" onClick={handleNext}>Next Step</button>
                                </div>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div key="s3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                                <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.1, marginBottom: '2rem' }}>
                                    The finer <span style={{ color: 'var(--accent)' }}>description.</span>
                                </h1>
                                {submitError && <div style={{ background: 'rgba(255,59,48,0.1)', border: '1px solid var(--accent)', padding: '1rem', marginBottom: '2rem', borderRadius: '8px', color: 'var(--accent)' }}>{submitError}</div>}
                                <div style={{ display: 'grid', gap: '2rem' }}>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
                                        <FormGroup label="Budget" error={errors.budget}>
                                            <select className="form-input-premium" value={formData.budget} onChange={e => updateField('budget', e.target.value)}>
                                                {['under $2k', '$2k-$5k', '$5k-$10k', '$10k+'].map(o => <option key={o} value={o}>{o}</option>)}
                                            </select>
                                        </FormGroup>
                                    </div>
                                    <FormGroup label="Project Description" error={errors.description}>
                                        <textarea className="form-input-premium" rows={3} style={{ resize: 'none' }} value={formData.description} onChange={e => updateField('description', e.target.value)} placeholder="Goals and vision..." />
                                    </FormGroup>
                                    <FormGroup label="Attach Document (Optional)">
                                        <p style={{ fontSize: '0.9rem', color: 'rgba(0,0,0,0.6)', marginTop: '-0.5rem', marginBottom: '0.8rem', lineHeight: '1.4' }}>
                                            Got a project brief or requirements document? Drop it here.<br />
                                            <span style={{ fontSize: '0.8rem', opacity: 0.8 }}>(Max size: 2MB)</span>
                                        </p>
                                        <div style={{ position: 'relative' }}>
                                            <input
                                                type="file"
                                                accept=".pdf,.doc,.docx,.txt"
                                                className="form-input-premium"
                                                style={{
                                                    padding: '0.8rem',
                                                    cursor: 'pointer',
                                                }}
                                                onChange={(e) => {
                                                    const file = e.target.files?.[0];
                                                    if (file && file.size > 2 * 1024 * 1024) {
                                                        alert("File size must not be more than 2 MB");
                                                        e.target.value = ''; // clears the file upload if greater than 2MB
                                                    }
                                                }}
                                            />
                                        </div>
                                    </FormGroup>
                                </div>
                                <div style={{ marginTop: '3rem', display: 'flex', justifyContent: 'space-between' }}>
                                    <button className="btn" onClick={() => setStep(2)}>Back</button>
                                    <button className="btn btn-dark" onClick={handleSubmit} disabled={isSubmitting}>
                                        {isSubmitting ? <Loader2 className="spin" /> : 'Submit Proposal'}
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {step === 4 && (
                            <motion.div key="s4" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: 'center', padding: '4rem 0' }}>
                                <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem' }}>
                                    <CheckCircle size={40} color="white" />
                                </div>
                                <h1>We've got it.</h1>
                                <p style={{ fontSize: '1.2rem', opacity: 0.7, marginBottom: '3rem' }}>Thanks {formData.full_name?.split(' ')[0]}. We'll be in touch shortly.</p>
                                <Link href="/" className="btn btn-dark">Return Home</Link>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
            {step < 4 && <EndCTA />}
        </main>
    );
};

const FormGroup = ({ label, error, children }: { label: string, error?: string, children: React.ReactNode }) => (
    <div className="form-group">
        <label className="form-label">{label}</label>
        {children}
        {error && <ErrorMessage message={error} />}
    </div>
);

const ErrorMessage = ({ message }: { message: string }) => (
    <div style={{ color: 'var(--accent)', fontSize: '0.8rem', marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <AlertCircle size={14} /> {message}
    </div>
);

export default ProjectEnquiry;
