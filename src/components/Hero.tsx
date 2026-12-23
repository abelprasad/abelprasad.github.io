import React, { useEffect, useState } from 'react';

const BOOT_LINES = [
  'portfolio, secure shell session established',
  '> loading profile: abel_prasad ............ OK',
  '> mounting /dev/projects ................. OK',
  '> whoami',
];

const Hero = () => {
  const [linesDone, setLinesDone] = useState(0);
  const [skipped, setSkipped] = useState(false);
  const reduced = typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (reduced || skipped) {
      setLinesDone(BOOT_LINES.length);
      return;
    }
    if (linesDone >= BOOT_LINES.length) return;
    const t = setTimeout(() => setLinesDone(d => d + 1), 300);
    return () => clearTimeout(t);
  }, [linesDone, skipped, reduced]);

  const done = linesDone >= BOOT_LINES.length;

  return (
    <section
      className="relative min-h-screen flex flex-col justify-center px-6 overflow-hidden"
      onClick={() => setSkipped(true)}
    >
      <div aria-hidden="true" className="bg-grid bg-grid-fade absolute inset-0" />
      <div className="relative z-10 max-w-7xl mx-auto w-full pt-28 pb-16">
        {/* boot sequence */}
        <div className="font-mono text-xs md:text-sm mb-8 min-h-[6.5rem]" aria-hidden={!done}>
          {BOOT_LINES.slice(0, linesDone).map((line, i) => (
            <p key={i} className={line.startsWith('>') ? 'text-brand-darkGreen' : 'text-gray-600'}>
              {line}
            </p>
          ))}
          {!done && <span className="blink text-brand-green">█</span>}
        </div>

        <div style={{ opacity: done ? 1 : 0.25, transition: 'opacity 0.4s' }}>
          <p className="font-mono text-brand-darkGreen text-xs md:text-sm tracking-[0.1em] mb-6 flex items-center gap-3">
            <span className="status-dot inline-block w-2 h-2 rounded-full bg-brand-green text-brand-green"></span>
            ABEL PRASAD // AI ENGINEER
          </p>
          <h1 className="font-mono text-5xl md:text-8xl font-bold tracking-tighter leading-[1.02] mb-8">
            I build AI tools<br />
            that work at <span className="text-brand-green">3 AM.</span>
            <span className="blink text-brand-green">█</span>
          </h1>
          <p className="text-brand-muted text-lg md:text-xl max-w-2xl leading-relaxed mb-12">
            Associate Software Engineer at <span className="text-brand-darkGreen font-semibold">Ascensus</span> by day.
            The rest of the time: a rescue platform with 1,468 dogs live, an MCP server that
            diagnosed a real failure in 17 seconds, and agents on hardware I host myself.
          </p>

          <div className="flex gap-4 flex-wrap mb-16">
            <a href="#projects" className="px-8 py-4 bg-brand-darkGreen hover:bg-green-800 text-white font-mono text-sm tracking-[0.15em] font-bold transition-all hover:-translate-y-0.5">
              ./view_projects
            </a>
            <a href="#contact" className="px-8 py-4 bg-transparent border border-brand-green/40 hover:border-brand-green text-brand-darkGreen font-mono text-sm tracking-[0.15em] font-bold transition-all">
              ./contact
            </a>
          </div>

          <div className="mb-16">
            <a href="/resume.pdf" download className="font-mono text-xs tracking-[0.15em] text-brand-muted hover:text-brand-darkGreen transition-colors">
              ./download_resume
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-brand-line border border-brand-line max-w-4xl">
            {[
              ["BASE", "PHILADELPHIA, PA"],
              ["ROLE", "ASSOC. SWE @ ASCENSUS"],
              ["EDUCATION", "PENN STATE CS, DEC 2026"],
              ["FOCUS", "MCP + AGENTS"],
            ].map(([k, v]) => (
              <div key={k} className="bg-white px-5 py-4">
                <p className="font-mono text-[10px] tracking-[0.3em] text-gray-600 mb-1">{k}</p>
                <p className="font-mono text-xs md:text-sm text-brand-ink">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
