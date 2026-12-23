import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const SECTIONS = ['experience', 'projects', 'stack', 'contact'] as const;
type Section = (typeof SECTIONS)[number];
type NavId = Section | 'workflow' | 'blog';

const Navbar = () => {
  const { pathname, hash } = useLocation();
  const [activeSection, setActiveSection] = useState<Section | null>(() => {
    const id = hash.slice(1) as Section;
    return SECTIONS.includes(id) ? id : null;
  });
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, hash]);

  // Page-based active state wins over scroll position.
  const pageActive: NavId | null = pathname.startsWith('/blog')
    ? 'blog'
    : pathname.startsWith('/projects')
      ? 'projects'
      : null;

  // Scrollspy for the home page sections.
  useEffect(() => {
    if (pathname !== '/') {
      setActiveSection(null);
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const probe = window.scrollY + Math.min(200, window.innerHeight * 0.35);
      let current: Section | null = null;
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) current = id;
      }
      // Contact is short, so force it when the page bottom is reached.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = 'contact';
      }
      setActiveSection((prev) => (prev === current ? prev : current));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname, hash]);

  const active: NavId | null = pageActive ?? (pathname === '/' ? activeSection : null);
  const anchor = (id: Section) => (pathname === '/' ? `#${id}` : `/#${id}`);

  const linkClass = (id: NavId) =>
    active === id
      ? 'text-brand-darkGreen font-bold underline decoration-brand-green decoration-2 underline-offset-8 transition-colors'
      : 'hover:text-brand-green transition-colors';

  const sectionLink = (id: Section, label: string, extra = '') => (
    <a
      href={anchor(id)}
      onClick={() => {
        if (pathname === '/') setActiveSection(id);
        setMenuOpen(false);
      }}
      aria-current={active === id ? (pageActive === id ? 'page' : 'location') : undefined}
      className={`${linkClass(id)} ${extra}`}
    >
      {label}
    </a>
  );

  const mobileItem = 'block px-6 py-3.5 border-b border-brand-line last:border-b-0';

  return (
    <nav className="fixed top-0 w-full z-50 px-6 py-5 flex justify-between items-center backdrop-blur-md bg-brand-black/70 border-b border-brand-line">
      <Link
        to="/"
        onClick={() => {
          // Already home: same-route Link does not scroll, so go to top ourselves.
          if (pathname === '/') {
            setActiveSection(null);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
        className="font-mono text-sm font-bold tracking-[0.15em] hover:text-brand-green transition-colors"
      >
        <span className="text-brand-darkGreen">abel@portfolio</span><span className="text-brand-muted">:~$</span><span className="blink text-brand-green">█</span>
      </Link>
      <div className="flex items-center gap-6">
        <div className="space-x-8 text-[11px] font-mono uppercase tracking-[0.1em] text-brand-muted hidden md:flex">
          {sectionLink('experience', 'Experience')}
          {sectionLink('projects', 'Projects')}
          {sectionLink('stack', 'Stack')}
          <a href="/workflow/" className={linkClass('workflow')}>Workflow</a>
          <Link
            to="/blog"
            aria-current={active === 'blog' ? 'page' : undefined}
            className={linkClass('blog')}
          >
            Blog
          </Link>
          {sectionLink('contact', 'Contact')}
        </div>
        <span className="hidden sm:flex items-center gap-2 font-mono text-[10px] tracking-[0.1em] text-brand-muted">
          <span className="status-dot inline-block w-1.5 h-1.5 rounded-full bg-brand-green text-brand-green"></span>
          ONLINE
        </span>
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className="md:hidden font-mono text-brand-darkGreen border border-brand-line px-3 py-1.5 text-sm leading-none hover:text-brand-green transition-colors"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>
      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden absolute top-full left-0 right-0 bg-[#fafaf7] border-b border-brand-line shadow-[0_18px_30px_-18px_rgba(20,83,45,0.35)] text-[12px] font-mono uppercase tracking-[0.1em] text-brand-muted"
        >
          {sectionLink('experience', 'Experience', mobileItem)}
          {sectionLink('projects', 'Projects', mobileItem)}
          {sectionLink('stack', 'Stack', mobileItem)}
          <a href="/workflow/" onClick={() => setMenuOpen(false)} className={`${linkClass('workflow')} ${mobileItem}`}>
            Workflow
          </a>
          <Link
            to="/blog"
            onClick={() => setMenuOpen(false)}
            aria-current={active === 'blog' ? 'page' : undefined}
            className={`${linkClass('blog')} ${mobileItem}`}
          >
            Blog
          </Link>
          {sectionLink('contact', 'Contact', mobileItem)}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
