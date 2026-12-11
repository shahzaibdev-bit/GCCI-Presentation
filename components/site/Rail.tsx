'use client';

import { GradualBlur } from '@/components/bits';
import { useEffect, useState } from 'react';
import { SECTIONS } from '@/lib/content';

/** Section rail on the right, plus presenter keys: → / PageDown / Space = next section, ← / PageUp = previous. */
export function Rail() {
  const [active, setActive] = useState(0);
  const [light, setLight] = useState(false);

  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const i = els.indexOf(e.target as HTMLElement);
        if (i >= 0) { setActive(i); setLight(e.target.classList.contains('paper')); }
      });
    }, { rootMargin: '-50% 0px -50% 0px' });
    els.forEach((el) => io.observe(el));

    const go = (dir: 1 | -1) => {
      const y = window.scrollY + 100;
      const tops = els.map((el) => el.getBoundingClientRect().top + window.scrollY);
      const next = dir === 1 ? tops.find((t) => t > y + 4) : [...tops].reverse().find((t) => t < y - 4);
      if (next !== undefined) window.scrollTo({ top: next - 80, behavior: 'smooth' });
    };
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest('input, textarea, [contenteditable], [role=dialog]')) return;
      if (['ArrowRight', 'PageDown'].includes(e.key) || (e.key === ' ' && !e.shiftKey)) { e.preventDefault(); go(1); }
      if (['ArrowLeft', 'PageUp'].includes(e.key) || (e.key === ' ' && e.shiftKey)) { e.preventDefault(); go(-1); }
    };
    window.addEventListener('keydown', onKey);
    return () => { io.disconnect(); window.removeEventListener('keydown', onKey); };
  }, []);

  return (
    <>
      <nav aria-label="Sections" className={`fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 flex-col items-center gap-2.5 lg:flex ${light ? 'rail-light' : ''}`}>
        {SECTIONS.map((s, i) => (
          <a key={s.id} href={`#${s.id}`} className="group relative grid place-items-center p-1" aria-label={s.label}>
            <span className="rail-dot" data-active={i === active} />
            <span className={`pointer-events-none absolute right-6 rounded-md px-2 py-1 text-[11px] font-semibold whitespace-nowrap opacity-0 transition group-hover:opacity-100 ${light ? 'bg-black text-white' : 'bg-white text-black'}`}>{s.label}</span>
          </a>
        ))}
      </nav>
      <div className={`fixed bottom-6 left-6 z-40 hidden font-mono text-[12px] md:block ${light ? 'text-black/50' : 'text-white/45'}`}>
        {String(active + 1).padStart(2, '0')} / {String(SECTIONS.length).padStart(2, '0')} · {SECTIONS[active].label}
      </div>
      <GradualBlur target="page" position="bottom" height="5.5rem" strength={1.6} layers={6} curve="bezier" exponential opacity={1} zIndex={30} />
    </>
  );
}
