"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import type { BlogPost } from '@/data/blog';

export default function BlogGrid({ posts }: { posts: BlogPost[] }) {
    if (!posts || posts.length === 0) {
        return (
            <div style={{ padding: '4rem 0', textAlign: 'center', color: 'var(--text-secondary)' }}>
                No posts available right now.
            </div>
        );
    }

    return (
        <div className="blog-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '4rem 3rem'
        }}>
            {posts.map((post, index) => (
                <motion.article
                    key={post.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    className="blog-card"
                >
                    <Link href={`/blog/${post.id}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block', height: '100%' }}>
                        <div style={{
                            aspectRatio: '16/10',
                            overflow: 'hidden',
                            marginBottom: '1.5rem',
                            position: 'relative',
                            background: '#f5f5f5'
                        }}>
                            {post.featured_image && (
                                <motion.img
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ duration: 0.6 }}
                                    src={post.featured_image}
                                    alt={post.title}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        display: 'block'
                                    }}
                                />
                            )}
                        </div>
                        <div className="blog-content">
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                marginBottom: '1rem',
                                fontSize: '0.75rem',
                                fontWeight: 700,
                                textTransform: 'uppercase',
                                letterSpacing: '0.1em',
                                color: 'var(--text-secondary)'
                            }}>
                                <span style={{ color: 'var(--accent)' }}>{post.category}</span>
                                <span>{post.date}</span>
                            </div>
                            <h3 style={{
                                fontSize: '1.5rem',
                                lineHeight: 1.3,
                                marginBottom: '1rem',
                                textTransform: 'none',
                                fontFamily: 'var(--font-serif)'
                            }}>
                                {post.title}
                            </h3>
                            <p style={{
                                fontSize: '1rem',
                                color: 'var(--text-secondary)',
                                lineHeight: 1.6,
                                display: '-webkit-box',
                                WebkitLineClamp: 3,
                                WebkitBoxOrient: 'vertical',
                                overflow: 'hidden',
                                margin: 0
                            }}>
                                {post.excerpt}
                            </p>
                        </div>
                    </Link>
                </motion.article>
            ))}
        </div>
    );
}
