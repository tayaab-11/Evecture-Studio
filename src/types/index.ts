export interface Project {
    id: string;
    title: string;
    category: string;
    filterCategory: 'Website Design' | 'Branding' | 'Both';
    color: string;
    description: string;
    client: string;
    year: string;
    services: string[];
    challenge: string;
    solution: string;
    image?: string;
    logo?: string;
    heroImage?: string;
    aboutImage?: string; // Image shown next to "About the Project" section
    bannerImage?: string; // Large banner image in gallery section
    galleryImage1?: string; // First small gallery image
    galleryImage2?: string; // Second small gallery image
}

export interface OnboardingSubmission {
    id?: string;
    full_name: string;
    company: string;
    email: string;
    project_type: string;
    budget: string;
    description: string;
    phone: string;
    created_at?: string;
}
