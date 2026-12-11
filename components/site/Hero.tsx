'use client';

import { Antigravity, BlurText, CardNav, CircularText, Magnet } from '@/components/bits';
import { ArrowDown, ArrowRight } from 'lucide-react';


const NAV_ITEMS = [
  { label: 'The case', description: 'What GCCI needs, and the system we propose.', links: [{ label: 'The challenge', href: '#challenge' }, { label: '35 modules', href: '#solution' }, { label: 'How work flows', href: '#journey' }] },
  { label: 'The proof', description: 'A working demo and ERPs already in use.', links: [{ label: 'Live demo', href: '#demo' }, { label: 'Integrity controls', href: '#trust' }, { label: 'Our work', href: '#work' }] },
  { label: 'The offer', description: 'Discovery, plan, price and the people.', links: [{ label: 'Proposal package', href: '#package' }, { label: 'Plan & price', href: '#plan' }, { label: 'Team', href: '#team' }] },
];

export function Nav() {
  return (
    <div className="fixed inset-x-0 top-4 z-50 px-4">
      <CardNav
        logo={<span className="flex items-center gap-2"><img src="/brand/bugchase-mark.png" alt="" style={{ width: 24, height: 24, objectFit: "contain" }} /><span className="font-[family-name:var(--font-display)] text-[15px] font-bold tracking-tight">Bug<span className="text-[#e8282b]">Chase</span></span></span>}
        logoAlt="BugChase × GCCI"
        logoHref="#top"
        items={NAV_ITEMS}
        cta={{ label: 'Start discovery', href: '#close' }}
        theme="dark"
        surface="glass"
        accentColor="#e8282b"
        maxWidth={900}
        cardHeight={170}
      />
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <div className="absolute inset-0">
        <Antigravity colors={['#e8282b', '#ffffff', '#ff7a7c']} colorMode="radial" count={1400} particleSize={0.8} magnetRadius={10} ringRadius={8} waveAmplitude={0.9} ambient={0.18} opacity={0.9} />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgb(10_10_11/55%)_55%,#0a0a0b_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#0a0a0b]" />

      <div className="wrap pointer-events-none relative z-10 pt-28 text-center">
        <div className="eyebrow mb-7 justify-center">BugChase × Gujranwala Chamber of Commerce &amp; Industry</div>
        <BlurText
          text="One record. Every desk. Fully traceable."
          animateBy="words"
          direction="bottom"
          delay={110}
          className="mx-auto max-w-[980px] justify-center font-[family-name:var(--font-display)] text-[clamp(44px,7.4vw,104px)] leading-[0.98] font-bold tracking-[-0.045em]"
        />
        <p className="lede mx-auto mt-7 text-center">
          An integrated ERP that follows every member firm from admission to renewal, every rupee from invoice to bank, and every decision from approval to archive.
        </p>
        <div className="pointer-events-auto mt-10 flex flex-wrap items-center justify-center gap-3">
          <Magnet padding={70} magnetStrength={3}>
            <a href="#challenge" className="btn btn-primary">See the proposal <ArrowRight className="size-4" /></a>
          </Magnet>
          <a href="#demo" className="btn btn-ghost">Watch the demo</a>
        </div>
        <div className="mx-auto mt-16 grid max-w-[760px] grid-cols-3 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 text-left backdrop-blur">
          {[['35', 'ERP modules'], ['21', 'accounting areas'], ['1', 'shared member record']].map(([n, l]) => (
            <div key={l} className="bg-[#0a0a0b]/70 px-6 py-5">
              <div className="font-[family-name:var(--font-display)] text-[34px] font-bold tracking-tight">{n}</div>
              <div className="text-[13px] text-[#a1a1aa]">{l}</div>
            </div>
          ))}
        </div>
      </div>

      <a href="#challenge" aria-label="Scroll to the challenge" className="absolute right-8 bottom-8 z-10 hidden md:block">
        <CircularText text="SCROLL · BUGCHASE × GCCI · 2026 · " size={128} fontSize={11} fontWeight={600} letterSpacing={2} spinDuration={24} color="#a1a1aa">
          <span className="grid size-11 place-items-center rounded-full bg-[#e8282b] text-white"><ArrowDown className="size-5" /></span>
        </CircularText>
      </a>
    </section>
  );
}
