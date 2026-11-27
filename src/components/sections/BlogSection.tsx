import Link from 'next/link';
import BlogGrid from './BlogGrid';
import { blogPosts as localBlogPosts } from '@/data/blog';
import { fetchBlogPosts } from '@/lib/supabase';
import { ArrowRight } from 'lucide-react';

export default async function BlogSection() {
    let posts = localBlogPosts;

    try {
        const dynamicPosts = await fetchBlogPosts();
        if (dynamicPosts && dynamicPosts.length > 0) {
            posts = dynamicPosts;
        }
    } catch (err) {
        console.error('Failed to load blog posts from Supabase:', err);
    }

    // Show only the latest 3 posts on the homepage
    const recentPosts = posts.slice(0, 3);

    return (
        <section id="blog" className="section" style={{ background: '#f8f9fa' }}>
            <div className="container">
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                    marginBottom: '4rem',
                    flexWrap: 'wrap',
                    gap: '2rem'
                }}>
                    <div>
                        <span style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.2rem', textTransform: 'uppercase' }}>
                            Insights
                        </span>
                        <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', marginTop: '0.5rem', lineHeight: 1.1 }}>
                            Latest Studio News
                        </h2>
                    </div>

                    <Link href="/blog" style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        fontSize: '0.8rem',
                        color: 'var(--text-primary)',
                        textDecoration: 'none',
                        borderBottom: '1px solid var(--text-primary)',
                        paddingBottom: '0.2rem'
                    }}>
                        View All Articles <ArrowRight size={16} />
                    </Link>
                </div>

                <BlogGrid posts={recentPosts} />
            </div>
        </section>
    );
}
