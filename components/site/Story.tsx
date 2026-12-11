'use client';

import { AnimatedContent, CodeSlots, MagicBento, ScrollExpand, TechText } from '@/components/bits';
import { useEffect, useRef, useState } from 'react';
import { BadgeCheck, Banknote, Building2, ExternalLink, FileCheck2, Landmark, LineChart, Megaphone, ShieldCheck, Users, Vote } from 'lucide-react';
import { AREAS, CHALLENGES, CONTROLS, DEMO_URL, JOURNEY } from '@/lib/content';
import { useInView } from './useInView';


/* ---------------- 1 · The challenge ---------------- */
export function Challenge() {
  return (
    <section id="challenge" className="section">
      <div className="wrap">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <div className="eyebrow">01 · The challenge</div>
            <h2 className="h-section mt-5">A chamber runs on trust. Today, trust runs on paper.</h2>
            <p className="lede mt-6">GCCI serves thousands of member firms across fees, services, elections and correspondence. Every desk does its job well, but the record of a firm is spread across all of them.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {CHALLENGES.map((c, i) => (
              <AnimatedContent key={c.k} distance={60} delay={i * 0.08} duration={0.9} blur={6}>
                <article className="card-dark h-full p-7">
                  <div className="font-mono text-[13px] text-[#e8282b]">{c.k}</div>
                  <h3 className="mt-10 text-[22px] leading-tight font-semibold">{c.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#a1a1aa]">{c.body}</p>
                </article>
              </AnimatedContent>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 2 · The solution ---------------- */
const AREA_ICONS = [Building2, Landmark, Vote, Megaphone, Users, LineChart];

export function Solution() {
  const [ref, seen] = useInView<HTMLDivElement>();
  return (
    <section id="solution" className="section paper">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-[640px]">
            <div className="eyebrow">02 · The solution</div>
            <h2 className="h-section mt-5">Every module GCCI asked for, on one shared record.</h2>
          </div>
          <p className="lede">Seven areas, 35 modules and 21 accounting areas, all reading and writing the same member, invoice, voucher and decision records.</p>
        </div>

        <div ref={ref} className="mt-12 h-[clamp(150px,22vw,300px)] text-[#0a0a0b]">
          {seen && (
            <TechText text="35 + 21" fontSize={260} fontWeight={700} fontFamily="sora, sans-serif" color="#0a0a0b" accentColor="#e8282b" intro="metrics" introDuration={2.2} guides labels specks={10} />
          )}
        </div>

        <div className="mt-10">
          <MagicBento
            theme="light"
            glowColor="232, 40, 43"
            columns={4}
            rowHeight={220}
            gap={14}
            enableStars={false}
            enableTilt={false}
            clickEffect={false}
            textAutoHide={false}
            items={AREAS.map((a, i) => {
              const Icon = AREA_ICONS[i];
              const header = <div className="magic-bento__header"><span className="magic-bento__icon"><Icon className="size-4" /></span><span className="magic-bento__label">{a.label}</span></div>;
              const text = <div className="magic-bento__text"><h3 className="magic-bento__title">{a.title}</h3><p className="magic-bento__description">{a.description}</p></div>;
              return {
                colSpan: a.span ?? 1, rowSpan: a.rows ?? 1, title: a.title,
                content: (
                  <div className="flex h-full flex-col justify-between gap-4">
                    {header}
                    {a.modules && (
                      <div className="flex flex-wrap content-start gap-1.5">
                        {a.modules.map((m) => <span key={m} className="rounded-full border border-black/8 bg-black/[0.03] px-2.5 py-1 text-[12px] font-medium text-[#3f3f46]">{m}</span>)}
                      </div>
                    )}
                    {text}
                  </div>
                ),
              };
            })}
          />
        </div>
      </div>
    </section>
  );
}

/* ---------------- 3 · How work flows ---------------- */
export function Journey() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i)); });
    }, { rootMargin: '-45% 0px -45% 0px' });
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <section id="journey" className="section">
      <div className="wrap grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <div className="eyebrow">03 · How work flows</div>
          <h2 className="h-section mt-5">Follow one factory through GCCI.</h2>
          <p className="lede mt-6">It joins, pays, asks for a Certificate of Origin and votes. Five desks touch it, and each one sees what the last one did, with who approved it and when.</p>
          <div className="mt-10 hidden gap-2 lg:flex">
            {JOURNEY.map((j, i) => (
              <span key={j.step} className="h-1.5 flex-1 rounded-full transition-all duration-500" style={{ background: i <= active ? '#e8282b' : 'rgb(255 255 255 / 12%)' }} />
            ))}
          </div>
          <div className="mt-4 hidden font-mono text-[13px] text-[#a1a1aa] lg:block">Step {active + 1} of {JOURNEY.length} · {JOURNEY[active].who}</div>
        </div>
        <ol className="relative space-y-5">
          {JOURNEY.map((j, i) => (
            <li key={j.step} data-i={i} ref={(el) => { refs.current[i] = el; }}
              className="card-dark p-8 transition-all duration-500" style={{ opacity: i === active ? 1 : 0.42, borderColor: i === active ? 'rgb(232 40 43 / 45%)' : undefined }}>
              <div className="flex items-center gap-4">
                <span className="grid size-11 place-items-center rounded-full border border-white/15 font-mono text-[14px]" style={{ background: i === active ? '#e8282b' : 'transparent' }}>{String(i + 1).padStart(2, '0')}</span>
                <span className="text-[12px] font-semibold tracking-[0.12em] text-[#a1a1aa] uppercase">{j.who}</span>
              </div>
              <h3 className="mt-6 text-[26px] font-semibold">{j.step}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-[#b4b4bd]">{j.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- 4 · Demo reveal ---------------- */
export function Demo() {
  return (
    <section id="demo" className="relative">
      <div className="wrap pt-24 pb-6 text-center">
        <div className="eyebrow justify-center">04 · Built before we were asked</div>
        <h2 className="h-section mx-auto mt-5 max-w-[860px]">We didn&apos;t write a promise. We built a working demo.</h2>
      </div>
      <ScrollExpand
        useWindowScroll
        src="/work/gcci.png"
        alt="GCCI ERP demo dashboard"
        title="GCCI ERP · live demo"
        scrollHint="Keep scrolling"
        startWidth={46}
        startHeight={56}
        startRadius={28}
        endRadius={0}
        mediaZoom={1.15}
        overlayScrim={0.6}
      >
        <div className="mx-6 flex max-w-[720px] flex-col items-center gap-5 rounded-[28px] border border-white/12 bg-[#0a0a0b]/75 px-8 py-8 text-center shadow-[0_30px_80px_-20px_rgb(0_0_0/70%)] backdrop-blur-xl">
          <p className="max-w-[620px] text-[clamp(18px,2vw,24px)] leading-snug font-medium text-white">All 35 modules, real workflows and sample data. Pay a renewal by 1Bill, approve a change with two officers, issue a QR certificate, run a polling booth.</p>
          <a href={DEMO_URL} target="_blank" rel="noreferrer" className="btn btn-primary">Open the live demo <ExternalLink className="size-4" /></a>
        </div>
      </ScrollExpand>
    </section>
  );
}

/* ---------------- 5 · Integrity ---------------- */
const CONTROL_ICONS = [ShieldCheck, FileCheck2, BadgeCheck, Banknote];

export function Trust() {
  const [ref, seen] = useInView<HTMLDivElement>('0px 0px -30% 0px');
  const [code, setCode] = useState('');
  const [status, setStatus] = useState<'idle' | 'success'>('idle');
  useEffect(() => {
    if (!seen) return;
    const target = '482913';
    let i = 0;
    const t = setInterval(() => { i += 1; setCode(target.slice(0, i)); if (i >= target.length) { clearInterval(t); setTimeout(() => setStatus('success'), 350); } }, 260);
    return () => clearInterval(t);
  }, [seen]);
  return (
    <section id="trust" className="section">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="wrap relative grid items-center gap-16 lg:grid-cols-2">
        <div>
          <div className="eyebrow">05 · Integrity by design</div>
          <h2 className="h-section mt-5">Nothing changes without a name, a reason and a second officer.</h2>
          <p className="lede mt-6">We run a security company. GCCI&apos;s records get the same treatment: protected ledgers, independent evidence and alerts that reach the President before anyone else.</p>
          <div ref={ref} className="card-dark mt-10 inline-flex flex-col gap-4 p-6">
            <div className="text-[13px] font-semibold text-[#a1a1aa]">Sensitive action · step-up verification</div>
            <CodeSlots length={6} value={code} onChange={setCode} status={status} accentColor="#e8282b" inkColor="#f5f5f5" slotColor="#232327" digitColor="#0a0a0b" slotSize={50} radius={14} ariaLabel="Demo one-time code" />
            <div className="flex items-center gap-2 text-[13px]" style={{ color: status === 'success' ? '#4ade80' : '#a1a1aa' }}>
              <span className="size-2 rounded-full" style={{ background: status === 'success' ? '#4ade80' : '#71717a' }} />
              {status === 'success' ? 'Verified · second officer approval recorded · audit entry written' : 'Waiting for the officer’s one-time code…'}
            </div>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {CONTROLS.map((c, i) => {
            const Icon = CONTROL_ICONS[i];
            return (
              <AnimatedContent key={c.title} distance={50} delay={i * 0.08} duration={0.8}>
                <article className="card-dark h-full p-7">
                  <span className="grid size-11 place-items-center rounded-2xl bg-[#e8282b]/12 text-[#ff6b6d]"><Icon className="size-5" /></span>
                  <h3 className="mt-6 text-[19px] font-semibold">{c.title}</h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#a1a1aa]">{c.body}</p>
                </article>
              </AnimatedContent>
            );
          })}
        </div>
      </div>
    </section>
  );
}
