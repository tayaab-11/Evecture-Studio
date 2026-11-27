import type { Project } from '../types';

/**
 * Local projects fallback.
 * PROJECTS ARE NOW DYNAMICALLY FETCHED FROM SUPABASE.
 * This file is kept as a type-safe entry point and fallback during development.
 */
export const projects: Project[] = [];
