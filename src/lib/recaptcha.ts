/**
 * Google reCAPTCHA v3 Integration
 * Invisible captcha that scores user behavior
 * 
 * Setup:
 * 1. Go to https://www.google.com/recaptcha/admin
 * 2. Register your site for reCAPTCHA v3
 * 3. Add your site key to .env as VITE_RECAPTCHA_SITE_KEY
 */

// Site key from environment (safe to expose)
const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || '';

// Check if reCAPTCHA is configured
export const isRecaptchaConfigured = (): boolean => {
    return Boolean(RECAPTCHA_SITE_KEY && RECAPTCHA_SITE_KEY !== 'your-recaptcha-site-key');
};

/**
 * Load reCAPTCHA script dynamically
 */
export const loadRecaptchaScript = (): Promise<void> => {
    return new Promise((resolve, reject) => {
        // Check if already loaded
        if (window.grecaptcha) {
            resolve();
            return;
        }

        // Check if script already exists
        if (document.querySelector('script[src*="recaptcha"]')) {
            // Wait for it to load
            const checkReady = setInterval(() => {
                if (window.grecaptcha) {
                    clearInterval(checkReady);
                    resolve();
                }
            }, 100);
            return;
        }

        if (!RECAPTCHA_SITE_KEY) {
            reject(new Error('reCAPTCHA site key not configured'));
            return;
        }

        const script = document.createElement('script');
        script.src = `https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`;
        script.async = true;
        script.defer = true;

        script.onload = () => {
            // Wait for grecaptcha to be ready
            const checkReady = setInterval(() => {
                if (window.grecaptcha) {
                    clearInterval(checkReady);
                    resolve();
                }
            }, 100);
        };

        script.onerror = () => reject(new Error('Failed to load reCAPTCHA script'));

        document.head.appendChild(script);
    });
};

/**
 * Execute reCAPTCHA and get token
 * @param action - Action name for scoring (e.g., 'onboarding_submit')
 * @returns Token string or null if failed
 */
export const executeRecaptcha = async (action: string): Promise<string | null> => {
    if (!isRecaptchaConfigured()) {
        if (process.env.NODE_ENV !== 'production') {
            console.warn('[reCAPTCHA] Not configured, skipping verification');
        }
        return null;
    }

    try {
        await loadRecaptchaScript();

        if (!window.grecaptcha) {
            throw new Error('reCAPTCHA not loaded');
        }

        const token = await window.grecaptcha.execute(RECAPTCHA_SITE_KEY, { action });
        return token;
    } catch (error) {
        if (process.env.NODE_ENV !== 'production') {
            console.error('[reCAPTCHA] Error:', error);
        }
        return null;
    }
};

/**
 * Verify reCAPTCHA token (should be done server-side in production)
 * For now, we just check if token exists
 * 
 * In production, you should:
 * 1. Send token to your backend/edge function
 * 2. Verify with Google's API using your secret key
 * 3. Check the score (0.0 to 1.0, higher = more likely human)
 */
export const verifyRecaptchaToken = async (token: string | null): Promise<boolean> => {
    // If reCAPTCHA not configured, allow submission
    if (!isRecaptchaConfigured()) {
        return true;
    }

    // If we got a token, the user passed basic checks
    // Full verification should be done server-side
    return token !== null;
};

// Extend Window interface for TypeScript
declare global {
    interface Window {
        grecaptcha: {
            ready: (callback: () => void) => void;
            execute: (siteKey: string, options: { action: string }) => Promise<string>;
        };
    }
}
