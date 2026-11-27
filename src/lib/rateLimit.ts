/**
 * Client-side Rate Limiting Utility
 * Prevents spam by limiting form submissions per time period
 */

interface RateLimitEntry {
    count: number;
    firstAttempt: number;
    lastAttempt: number;
}

const STORAGE_KEY = 'evecture_rate_limit';
const MAX_ATTEMPTS = 3; // Max submissions allowed
const TIME_WINDOW_MS = 60 * 60 * 1000; // 1 hour window
const COOLDOWN_MS = 5 * 60 * 1000; // 5 minute cooldown after limit hit

/**
 * Get current rate limit data from localStorage
 */
const getRateLimitData = (): RateLimitEntry | null => {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        if (!data) return null;
        return JSON.parse(data);
    } catch {
        return null;
    }
};

/**
 * Save rate limit data to localStorage
 */
const setRateLimitData = (data: RateLimitEntry): void => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
        // localStorage might be full or disabled
    }
};

/**
 * Check if user is rate limited
 * @returns Object with isLimited boolean and optional message
 */
export const checkRateLimit = (): { isLimited: boolean; message?: string; remainingAttempts?: number } => {
    const now = Date.now();
    const data = getRateLimitData();

    // No previous data - user is not limited
    if (!data) {
        return { isLimited: false, remainingAttempts: MAX_ATTEMPTS };
    }

    // Check if time window has passed - reset counter
    if (now - data.firstAttempt > TIME_WINDOW_MS) {
        return { isLimited: false, remainingAttempts: MAX_ATTEMPTS };
    }

    // Check if still in cooldown after hitting limit
    if (data.count >= MAX_ATTEMPTS) {
        const cooldownRemaining = COOLDOWN_MS - (now - data.lastAttempt);
        if (cooldownRemaining > 0) {
            const minutesRemaining = Math.ceil(cooldownRemaining / 60000);
            return {
                isLimited: true,
                message: `Too many submissions. Please try again in ${minutesRemaining} minute${minutesRemaining > 1 ? 's' : ''}.`,
                remainingAttempts: 0,
            };
        }
        // Cooldown passed, reset
        return { isLimited: false, remainingAttempts: MAX_ATTEMPTS };
    }

    // User has attempts remaining
    return {
        isLimited: false,
        remainingAttempts: MAX_ATTEMPTS - data.count,
    };
};

/**
 * Record a form submission attempt
 */
export const recordSubmission = (): void => {
    const now = Date.now();
    const data = getRateLimitData();

    if (!data || now - data.firstAttempt > TIME_WINDOW_MS) {
        // Start fresh
        setRateLimitData({
            count: 1,
            firstAttempt: now,
            lastAttempt: now,
        });
    } else {
        // Increment counter
        setRateLimitData({
            ...data,
            count: data.count + 1,
            lastAttempt: now,
        });
    }
};

/**
 * Reset rate limit (useful after successful submission if needed)
 */
export const resetRateLimit = (): void => {
    try {
        localStorage.removeItem(STORAGE_KEY);
    } catch {
        // Ignore errors
    }
};
