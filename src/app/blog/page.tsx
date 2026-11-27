import Header from '@/components/Header';
import EndCTA from '@/components/sections/EndCTA';
import BlogGrid from '@/components/sections/BlogGrid';
import { blogPosts as localBlogPosts } from '@/data/blog';
import { fetchBlogPosts } from '@/lib/supabase';

export const metadata = {
    title: 'Insights | Evecture Studio',
    description: 'Latest news, ideas, and thoughts from the Evecture Studio team.',
};

export default async function Blog() {
    let posts = localBlogPosts;

    try {
        const dynamicPosts = await fetchBlogPosts();
        if (dynamicPosts && dynamicPosts.length > 0) {
            posts = dynamicPosts;
        }
    } catch (err) {
        console.error('Failed to load blog posts from Supabase:', err);
    }

    return (
        <main>
            <Header />
            <section className="section" style={{ background: '#fff', paddingTop: '150px' }}>
                <div className="container">
                    {/* Header Section */}
                    <div className="blog-header" style={{ marginBottom: '5rem' }}>
                        <div>
                            <span style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.2rem', textTransform: 'uppercase' }}>
                                Insights
                            </span>
                            <h1 style={{ fontSize: 'clamp(3rem, 10vw, 5rem)', marginTop: '1rem', lineHeight: 1.1 }}>
                                Latest News
                            </h1>
                        </div>
                    </div>

                    <BlogGrid posts={posts} />
                </div>
            </section>
            <EndCTA />
        </main>
    );
}
