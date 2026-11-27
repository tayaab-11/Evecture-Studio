import { createClient, SupabaseClient } from '@supabase/supabase-js';
import type { OnboardingSubmission, Project } from '../types';
import type { BlogPost } from '../data/blog';

// Environment variables (safely loaded via Vite)
const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim();
const supabaseAnonKey = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '').trim();

// Check if credentials are properly configured
const isConfigured = Boolean(
    supabaseUrl &&
    supabaseAnonKey &&
    supabaseUrl.includes('supabase.co')
);

// Initialize Supabase client
let supabase: SupabaseClient | null = null;

if (isConfigured) {
    try {
        supabase = createClient(supabaseUrl, supabaseAnonKey, {
            auth: {
                autoRefreshToken: false,
                persistSession: false,
                detectSessionInUrl: false,
            },
        });
    } catch (err) {
        console.error('[Supabase] Init error:', err);
    }
}

// Storage bucket name
export const STORAGE_BUCKET = 'media';

// Internal response type
interface SubmissionResponse {
    success: boolean;
    error?: string;
}

/**
 * Get public URL for stored images
 * - Uses Supabase client if available
 * - Falls back to manual URL construction if SDK initialization fails
 * - Returns input path as final fallback
 */
export const getStorageUrl = (path: string): string => {
    const cleanPath = path.trim().replace(/^\/+/, '');

    // Attempt 1: Use active Supabase client
    if (supabase) {
        try {
            const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(cleanPath);
            if (data?.publicUrl) return data.publicUrl;
        } catch (err) {
            console.error('[Supabase] Storage SDK error:', err);
        }
    }

    // Attempt 2: Manual construction (Robust fallback for Vercel)
    if (supabaseUrl && supabaseUrl.includes('supabase.co')) {
        const baseUrl = supabaseUrl.endsWith('/') ? supabaseUrl.slice(0, -1) : supabaseUrl;
        return `${baseUrl}/storage/v1/object/public/${STORAGE_BUCKET}/${cleanPath}`;
    }

    // Final Fallback
    return `/${cleanPath}`;
};

/**
 * Get optimized image URL with transformations
 * Supabase Storage Pro feature - resize on the fly
 */
export const getOptimizedImageUrl = (
    path: string,
    options?: {
        width?: number;
        height?: number;
        quality?: number;
    }
): string => {
    if (!supabase) return path;

    const { width, height, quality = 80 } = options || {};

    const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(path, {
        transform: {
            width,
            height,
            quality,
        },
    });

    return data.publicUrl;
};

/**
 * Sanitize user input to prevent injection attacks
 */
const sanitizeInput = (input: string | undefined): string => {
    if (!input) return '';
    return input
        .trim()
        .slice(0, 5000) // Limit length
        .replace(/<[^>]*>/g, ''); // Remove HTML tags
};

/**
 * Validate email format
 */
const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email) && email.length <= 254;
};

/**
 * Submit onboarding form data securely
 * - Validates and sanitizes all inputs
 * - Returns generic error messages (no internal details exposed)
 */
export const submitOnboardingForm = async (
    formData: OnboardingSubmission
): Promise<SubmissionResponse> => {
    // Check configuration
    if (!supabase) {
        return {
            success: false,
            error: 'Service temporarily unavailable. Please try again later.'
        };
    }

    // Validate email format (only if provided)
    if (formData.email?.trim() && !isValidEmail(formData.email)) {
        return { success: false, error: 'Please enter a valid email address.' };
    }

    try {
        // Sanitize all inputs before submission
        const sanitizedData = {
            full_name: sanitizeInput(formData.full_name),
            email: sanitizeInput(formData.email).toLowerCase(),
            project_type: sanitizeInput(formData.project_type),
            description: sanitizeInput(formData.description),
            ...(formData.company?.trim() ? { company: sanitizeInput(formData.company) } : {}),
            ...(formData.budget?.trim() ? { budget: sanitizeInput(formData.budget) } : {}),
            phone: formData.phone?.trim() ? sanitizeInput(formData.phone) : null,
        };

        const { error } = await supabase
            .from('onboarding_submissions')
            .insert([sanitizedData]);

        if (error) {
            if (process.env.NODE_ENV !== 'production') {
                console.error('[Supabase]', error.message);
            }
            return {
                success: false,
                error: 'Unable to submit form. Please try again later.'
            };
        }

        return { success: true };
    } catch {
        return {
            success: false,
            error: 'An unexpected error occurred. Please try again.'
        };
    }
};

/**
 * Check if Supabase is properly configured
 */
export const isSupabaseConfigured = (): boolean => {
    // If we have both keys, it's configured enough to try loading images
    const configured = Boolean(supabaseUrl && supabaseAnonKey);

    if (!configured && process.env.NODE_ENV === 'production') {
        console.warn('[Supabase] Environment variables missing on Vercel!');
    }

    return configured;
};

/**
 * Fetch all projects from Supabase
 */
export const fetchProjects = async (): Promise<Project[]> => {
    if (!supabase) return [];

    try {
        const { data, error } = await supabase
            .from('projects')
            .select('*')
            .order('sort_order', { ascending: true });

        if (error) {
            console.warn('[Supabase] Could not fetch projects (verify connection or table schema).');
            return [];
        }

        return (data || []).map(mapDbToProject);
    } catch (err) {
        console.error('[Supabase] Unexpected fetch error:', err);
        return [];
    }
};

/**
 * Maps database snake_case fields to frontend camelCase Project interface
 */
const mapDbToProject = (dbProject: any): Project => {
    return {
        id: dbProject.id,
        title: dbProject.title,
        category: dbProject.category,
        filterCategory: dbProject.filter_category,
        color: dbProject.color,
        description: dbProject.description,
        client: dbProject.client,
        year: dbProject.year,
        services: dbProject.services || [],
        challenge: dbProject.challenge || '',
        solution: dbProject.solution || '',
        image: dbProject.image ? getStorageUrl(dbProject.image) : undefined,
        logo: dbProject.logo ? getStorageUrl(dbProject.logo) : undefined,
        heroImage: dbProject.hero_image ? getStorageUrl(dbProject.hero_image) : undefined,
        aboutImage: dbProject.about_image ? getStorageUrl(dbProject.about_image) : undefined,
        bannerImage: dbProject.banner_image ? getStorageUrl(dbProject.banner_image) : undefined,
        galleryImage1: dbProject.gallery_image_1 ? getStorageUrl(dbProject.gallery_image_1) : undefined,
        galleryImage2: dbProject.gallery_image_2 ? getStorageUrl(dbProject.gallery_image_2) : undefined,
    };
};

/**
 * Fetch all blog posts from Supabase
 */
export const fetchBlogPosts = async (): Promise<BlogPost[]> => {
    if (!supabase) return [];

    try {
        const { data, error } = await supabase
            .from('blogs')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.warn('[Supabase] Could not fetch blogs (verify connection or table schema).');
            return [];
        }

        return (data || []).map(mapDbToBlogPost);
    } catch (err) {
        console.error('[Supabase] Unexpected blog fetch error:', err);
        return [];
    }
};

/**
 * Fetch a single blog post by ID from Supabase
 */
export const fetchBlogPostById = async (id: string): Promise<BlogPost | null> => {
    if (!supabase) return null;

    try {
        const { data, error } = await supabase
            .from('blogs')
            .select('*')
            .eq('id', id)
            .single();

        if (error) {
            console.warn('[Supabase] Could not fetch blog post (verify connection or table schema).');
            return null;
        }

        return data ? mapDbToBlogPost(data) : null;
    } catch (err) {
        console.error('[Supabase] Unexpected blog post fetch error:', err);
        return null;
    }
};

/**
 * Maps database snake_case fields to BlogPost interface
 */
const mapDbToBlogPost = (dbPost: any): BlogPost => {
    return {
        id: dbPost.id,
        title: dbPost.title,
        excerpt: dbPost.excerpt,
        category: dbPost.category,
        date: dbPost.date,
        readTime: dbPost.read_time,
        featured_image: dbPost.featured_image || undefined,
        content: dbPost.content,
        author: dbPost.author || undefined,
        tags: dbPost.tags || [],
    };
};

export { supabase };
