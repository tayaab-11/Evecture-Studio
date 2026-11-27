import Link from 'next/link';
import Header from '@/components/Header';
import EndCTA from '@/components/sections/EndCTA';
import { blogPosts } from '@/data/blog';
import { fetchBlogPostById } from '@/lib/supabase';
import { notFound } from 'next/navigation';

export async function generateMetadata({ params }: { params: { id: string } }) {
    const p = await params;
    const { id } = p;

    let post = blogPosts.find((p) => p.id === id);
    if (!post) {
        try {
            const dynamicPost = await fetchBlogPostById(id);
            if (dynamicPost) post = dynamicPost;
        } catch (err) { }
    }

    if (!post) return { title: 'Post Not Found' };

    return {
        title: `${post.title} | Evecture Studio Insights`,
        description: post.excerpt,
    };
}

export default async function BlogPostDetail({ params }: { params: { id: string } }) {
    // Next.js 15+ convention for dynamic route params
    const resolvedParams = await params;
    const { id } = resolvedParams;

    let post = blogPosts.find((p) => p.id === id);

    if (!post) {
        try {
            const dynamicPost = await fetchBlogPostById(id);
            if (dynamicPost) {
                post = dynamicPost;
            }
        } catch (err) {
            console.error('Failed to load blog post from Supabase:', err);
        }
    }

    if (!post) {
        notFound();
    }

    return (
        <main>
            <Header variant="light" />

            {/* Hero Section */}
            <section className="post-hero" style={{
                position: 'relative',
                height: '70vh',
                minHeight: '500px',
                display: 'flex',
                alignItems: 'end',
                paddingBottom: '5rem',
                color: '#fff',
                overflow: 'hidden',
                backgroundColor: '#141412'
            }}>
                {/* Background Image */}
                {post.featured_image && (
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        zIndex: 0
                    }}>
                        <img
                            src={post.featured_image}
                            alt={post.title}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    </div>
                )}

                {/* Overlay - Always visible for text readability */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(to top, rgba(0,0,0,0.9), rgba(0,0,0,0.3))',
                    zIndex: 1
                }} />

                <div className="container" style={{ width: '100%', position: 'relative', zIndex: 2 }}>
                    <div>
                        <div style={{
                            display: 'flex',
                            gap: '1rem',
                            flexWrap: 'wrap',
                            marginBottom: '1rem',
                            fontWeight: 700,
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                            fontSize: '0.8rem'
                        }}>
                            <span style={{ color: 'var(--accent)' }}>{post.category}</span>
                            <span style={{ opacity: 0.8 }}>•</span>
                            <span>{post.date}</span>
                            <span style={{ opacity: 0.8 }}>•</span>
                            <span>{post.readTime}</span>
                        </div>
                        <h1 style={{
                            fontSize: 'clamp(2.5rem, 8vw, 5rem)',
                            maxWidth: '1000px',
                            lineHeight: 1.1,
                            marginBottom: '2rem'
                        }}>
                            {post.title}
                        </h1>

                        {post.author && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1rem' }}>
                                <span>By <strong>{post.author}</strong></span>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Content Section */}
            <section className="section" style={{ background: '#fff' }}>
                <div className="container" style={{ maxWidth: '800px' }}>
                    <div
                        className="blog-content-body"
                        dangerouslySetInnerHTML={{ __html: post.content }}
                    />

                    {/* Tags */}
                    {post.tags && (
                        <div style={{ marginTop: '4rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                            {post.tags.map(tag => (
                                <span key={tag} style={{
                                    padding: '0.5rem 1rem',
                                    background: '#f5f5f5',
                                    borderRadius: '50px',
                                    fontSize: '0.8rem',
                                    fontWeight: 600,
                                    color: 'var(--text-secondary)'
                                }}>
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    )}

                    <div style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid rgba(0,0,0,0.1)' }}>
                        <Link href="/blog" style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            fontWeight: 700,
                            textTransform: 'uppercase',
                            fontSize: '0.8rem',
                            letterSpacing: '0.1em'
                        }}>
                            ← Back to all posts
                        </Link>
                    </div>
                </div>
            </section>

            <style>{`
                .blog-content-body {
                     font-size: 1.25rem;
                     line-height: 1.8;
                     color: var(--text-primary);
                }
                .blog-content-body p {
                    margin-bottom: 2rem;
                    color: #333;
                }
                .blog-content-body h2 {
                    font-size: 2rem;
                    margin-top: 3rem;
                    margin-bottom: 1.5rem;
                }
                .blog-content-body h3 {
                    font-size: 1.5rem;
                    margin-top: 2rem;
                    margin-bottom: 1rem;
                }
                .blog-content-body ul {
                    margin-bottom: 2rem;
                    padding-left: 1.5rem;
                }
                .blog-content-body li {
                    margin-bottom: 0.5rem;
                }
                .blog-content-body .lead {
                    font-size: 1.5rem;
                    font-weight: 500;
                    margin-bottom: 3rem;
                    color: var(--text-primary);
                }
                .blog-content-body blockquote {
                    border-left: 4px solid var(--accent);
                    padding-left: 1.5rem;
                    font-style: italic;
                    font-size: 1.5rem;
                    color: #555;
                    margin: 3rem 0;
                }
                .blog-content-body strong, .blog-content-body em {
                    color: var(--text-primary);
                }
                @media (max-width: 768px) {
                    .blog-content-body {
                        font-size: 1.1rem;
                    }
                    .blog-content-body h2 {
                        font-size: 1.75rem;
                    }
                }
            `}</style>

            <EndCTA />
        </main>
    );
}
