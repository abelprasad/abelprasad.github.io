import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import PageKicker from '../components/PageKicker';
import { allPosts, formatDate } from '../data/posts';

const BlogPostPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const post = allPosts.find(p => p.slug === slug);

  if (!post) {
    return (
      <main className="antialiased min-h-screen flex flex-col items-center justify-center">
        <Navbar />
        <p className="text-brand-muted text-lg">Post not found.</p>
        <button onClick={() => navigate('/blog')} className="mt-6 text-brand-darkGreen hover:text-green-800 transition-colors">← Back to Blog</button>
      </main>
    );
  }

  return (
    <main className="antialiased min-h-screen">
      <Navbar />
      <article className="pt-32 pb-24">
        <div className="page-shell">
          <div className="max-w-2xl">
          <button
            onClick={() => navigate('/blog')}
            className="flex items-center gap-2 text-brand-muted hover:text-brand-darkGreen transition-colors mb-12"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
            Back to Blog
          </button>
          <PageKicker />
          <div className="flex flex-wrap gap-2 mb-6">
            {post.tags.map(tag => (
              <span key={tag} className="px-3 py-1 bg-brand-dim text-brand-darkGreen text-xs rounded-none font-mono">{tag}</span>
            ))}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">{post.title}</h1>
          <div className="flex items-center gap-4 text-xs text-gray-600 font-mono mb-12 border-b border-brand-line pb-8">
            <span>{formatDate(post.date)}</span>
            <span>·</span>
            <span>{post.readTime}</span>
          </div>
          <div
            className="text-brand-ink leading-relaxed text-lg
              [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-brand-ink [&_h2]:mt-12 [&_h2]:mb-4
              [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-brand-ink [&_h3]:mt-8 [&_h3]:mb-3
              [&_p]:mb-6
              [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-6 [&_ul]:space-y-2
              [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-6 [&_ol]:space-y-2
              [&_li]:text-brand-ink
              [&_strong]:text-brand-ink [&_strong]:font-semibold
              [&_em]:italic
              [&_a]:text-brand-darkGreen [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-brand-darkGreen
              [&_code]:bg-brand-dim [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-sm [&_code]:font-mono [&_code]:text-brand-darkGreen
              [&_pre]:bg-brand-dim [&_pre]:border [&_pre]:border-brand-line [&_pre]:rounded-none [&_pre]:p-6 [&_pre]:overflow-x-auto [&_pre]:mb-6 [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:text-brand-ink [&_pre_code]:text-sm
              [&_blockquote]:border-l-2 [&_blockquote]:border-brand-green [&_blockquote]:pl-6 [&_blockquote]:text-brand-muted [&_blockquote]:italic [&_blockquote]:mb-6
              [&_hr]:border-brand-line [&_hr]:my-10"
            dangerouslySetInnerHTML={{ __html: post.htmlContent }}
          />
          </div>
        </div>
      </article>
      <footer className="py-12 px-6 text-center text-gray-600 text-xs border-t border-brand-line uppercase tracking-[0.2em]">
        © {new Date().getFullYear()} Abel Prasad — Built & self-hosted
      </footer>
    </main>
  );
};

export default BlogPostPage;
