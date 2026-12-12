'use client';

import { AnimatedContent, ClickSpark, FlexCarousel, Folder, LogoLoop, ParticleText } from '@/components/bits';
import { useEffect, useState } from 'react';
import { ArrowRight, Check, ExternalLink, Mail, MousePointerClick, X } from 'lucide-react';
import { CONTACT_HREF, DEMO_URL, DOCS, MILESTONES, PHASES, PORTFOLIO_NAMES, PROJECTS, STACK_NAMES, TEAM, type Project } from '@/lib/content';
import { useInView } from './useInView';


/* ---------------- Shared dialog ---------------- */
function Dialog({ open, onClose, children, label }: { open: boolean; onClose: () => void; children: React.ReactNode; label: string }) {
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    document.documentElement.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.documentElement.style.overflow = ''; };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="anim-fade fixed inset-0 z-[90] grid place-items-center bg-black/70 p-4 backdrop-blur-md" onMouseDown={onClose} role="dialog" aria-modal="true" aria-label={label}>
      <div className="anim-pop relative max-h-[90dvh] w-full max-w-[1040px] overflow-y-auto rounded-[28px] border border-white/10 bg-[#111113] shadow-[0_40px_120px_-20px_rgb(0_0_0/80%)]" onMouseDown={(e) => e.stopPropagation()}>
        <button onClick={onClose} aria-label="Close" className="absolute top-4 right-4 z-10 grid size-10 cursor-pointer place-items-center rounded-full bg-black/60 text-white backdrop-blur transition hover:bg-[#e8282b]"><X className="size-5" /></button>
        {children}
      </div>
    </div>
  );
}

function ProjectDetail({ p }: { p: Project }) {
  return (
    <div className="grid lg:grid-cols-[1.25fr_1fr]">
      <div className="relative bg-[#0a0a0b]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.image} alt={`${p.name} screenshot`} className="h-full max-h-[70dvh] w-full object-cover object-left-top lg:max-h-none" />
      </div>
      <div className="p-8 lg:p-10">
        <div className="eyebrow">{p.kind}</div>
        <h3 className="mt-4 text-[34px] leading-tight font-bold">{p.name}</h3>
        <div className="mt-1 text-[15px] text-[#a1a1aa]">{p.client}</div>
        <p className="mt-6 text-[16px] leading-relaxed text-[#d4d4d8]">{p.summary}</p>
        <ul className="mt-6 space-y-3">
          {p.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-[14.5px] leading-snug text-[#c4c4cc]"><Check className="mt-0.5 size-4 shrink-0 text-[#e8282b]" />{h}</li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap gap-2">
          <span className="rounded-full bg-[#e8282b] px-3 py-1 text-[12px] font-semibold">{p.status}</span>
          {p.stack.map((s) => <span key={s} className="rounded-full border border-white/12 px-3 py-1 text-[12px] text-[#c4c4cc]">{s}</span>)}
        </div>
        {p.slug === 'gcci' && (
          <a href={DEMO_URL} target="_blank" rel="noreferrer" className="btn btn-primary mt-7">Open the live demo <ExternalLink className="size-4" /></a>
        )}
      </div>
    </div>
  );
}

/* ---------------- 6 · Our work ---------------- */
export function Work() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<Project | null>(null);
  const p = PROJECTS[active];
  return (
    <section id="work" className="section overflow-hidden pb-0">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-[680px]">
            <div className="eyebrow">06 · Proof, not promises</div>
            <h2 className="h-section mt-5">ERPs we have already built and run.</h2>
          </div>
          <p className="lede">Factories and platforms in Punjab that run on our software today. Drag through the work, then click any screen to open the full story.</p>
        </div>
      </div>

      <div className="relative mt-12 h-[min(64vh,620px)]">
        <FlexCarousel
          items={PROJECTS.map((x) => ({ src: x.image, alt: `${x.name} screenshot`, title: x.name }))}
          preset="liquid"
          cardHeight={0.62}
          gap={18}
          radius={22}
          captions
          captureWheel={false}
          focusOnClick={false}
          onChange={(i: number) => setActive(i)}
          onSelect={(i: number) => setOpen(PROJECTS[i])}
        />
      </div>

      <div className="wrap mt-8">
        <div key={p.slug} className="anim-fade card-dark flex flex-wrap items-center gap-x-10 gap-y-4 p-6">
          <div className="min-w-[220px]">
            <div className="text-[12px] font-semibold tracking-[0.12em] text-[#a1a1aa] uppercase">{p.client}</div>
            <div className="mt-1 text-[22px] font-semibold">{p.name}</div>
          </div>
          <p className="min-w-[280px] flex-1 text-[15px] leading-relaxed text-[#b4b4bd]">{p.summary}</p>
          <button onClick={() => setOpen(p)} className="btn btn-ghost cursor-pointer"><MousePointerClick className="size-4" />View details</button>
        </div>
      </div>

      <div className="mt-20 border-y border-white/8 py-8">
        <div className="wrap mb-5 text-center text-[12px] font-semibold tracking-[0.14em] text-[#71717a] uppercase">Our portfolio and the platform GCCI will run on</div>
        <LogoLoop
          logos={[...PORTFOLIO_NAMES.map((n) => ({ node: <span className="font-[family-name:var(--font-display)] text-[22px] font-semibold text-white">{n}</span>, title: n })),
            ...STACK_NAMES.map((n) => ({ node: <span className="font-mono text-[15px] text-[#a1a1aa]">{n}</span>, title: n }))]}
          speed={60}
          gap={56}
          logoHeight={30}
          pauseOnHover
          fadeOut
          ariaLabel="Portfolio and technology"
        />
      </div>

      <Dialog open={!!open} onClose={() => setOpen(null)} label={open?.name ?? ''}>{open && <ProjectDetail p={open} />}</Dialog>
    </section>
  );
}

/* ---------------- 7 · The proposal package ---------------- */
export function Package() {
  const [doc, setDoc] = useState<(typeof DOCS)[number] | null>(null);
  return (
    <section id="package" className="section paper overflow-hidden">
      <div className="wrap grid items-center gap-16 lg:grid-cols-2">
        <div>
          <div className="eyebrow">07 · What GCCI receives first</div>
          <h2 className="h-section mt-5">Start small. See proof. Then decide.</h2>
          <p className="lede mt-6">Before a single rupee of implementation, GCCI gets a four-week discovery: workshops with every desk, a witnessed accounting proof and a costed decision package. Open the folder to look inside.</p>
          <div className="mt-8 grid max-w-[520px] grid-cols-2 gap-3">
            {DOCS.map((d) => (
              <button key={d.title} onClick={() => setDoc(d)} className="card-light cursor-pointer p-5 text-left">
                <div className="text-[15px] font-semibold">{d.title}</div>
                <div className="mt-1 text-[13px] text-[#6b6b74]">{d.description}</div>
              </button>
            ))}
          </div>
        </div>
        <div className="grid h-[460px] place-items-center">
          <Folder
            label="GCCI · Discovery package"
            items={DOCS.map((d) => ({ title: d.title, description: d.description }))}
            color="#e8282b"
            theme="light"
            size={1.5}
            layout="spread"
            onItemClick={(_: unknown, i: number) => setDoc(DOCS[i])}
          />
        </div>
      </div>
      <Dialog open={!!doc} onClose={() => setDoc(null)} label={doc?.title ?? ''}>
        {doc && (
          <div className="max-w-[640px] p-10">
            <div className="eyebrow">Proposal package</div>
            <h3 className="mt-4 text-[32px] font-bold">{doc.title}</h3>
            <div className="mt-1 font-mono text-[14px] text-[#e8282b]">{doc.description}</div>
            <p className="mt-6 text-[16.5px] leading-relaxed text-[#d4d4d8]">{doc.detail}</p>
          </div>
        )}
      </Dialog>
    </section>
  );
}

/* ---------------- 8 · Plan & price ---------------- */
export function Plan() {
  const [ref, seen] = useInView<HTMLDivElement>();
  return (
    <section id="plan" className="section">
      <div className="wrap">
        <div className="eyebrow">08 · Plan &amp; price</div>
        <h2 className="h-section mt-5 max-w-[820px]">A clear price, paid only against accepted work.</h2>

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          <div className="card-dark p-8">
            <div className="text-[13px] font-semibold tracking-[0.1em] text-[#a1a1aa] uppercase">Discovery</div>
            <div className="mt-4 font-[family-name:var(--font-display)] text-[40px] font-bold tracking-tight">PKR 115,000</div>
            <div className="mt-1 text-[14px] text-[#a1a1aa]">4 weeks · credited if GCCI awards implementation</div>
          </div>
          <div className="card-dark relative overflow-hidden p-8" style={{ borderColor: 'rgb(232 40 43 / 45%)' }}>
            <div className="absolute -top-20 -right-20 size-56 rounded-full bg-[#e8282b]/25 blur-3xl" />
            <div className="relative text-[13px] font-semibold tracking-[0.1em] text-[#ff8587] uppercase">Implementation target</div>
            <div className="relative mt-4 font-[family-name:var(--font-display)] text-[40px] font-bold tracking-tight">PKR 3.5–4.0m</div>
            <div className="relative mt-1 text-[14px] text-[#a1a1aa]">All 35 modules · before tax · discovery credit included</div>
          </div>
          <div className="card-dark p-8">
            <div className="text-[13px] font-semibold tracking-[0.1em] text-[#a1a1aa] uppercase">Delivery</div>
            <div className="mt-4 font-[family-name:var(--font-display)] text-[40px] font-bold tracking-tight">44–52 weeks</div>
            <div className="mt-1 text-[14px] text-[#a1a1aa]">Worked back from GCCI&apos;s election calendar</div>
          </div>
        </div>

        <div ref={ref} className="card-dark mt-4 p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="text-[20px] font-semibold">Implementation phases</h3>
            <span className="font-mono text-[12px] text-[#71717a]">week 1 → 52</span>
          </div>
          <div className="mt-8 space-y-4">
            {PHASES.map((ph, i) => {
              const left = ((ph.range[0] - 1) / 52) * 100, width = ((ph.range[1] - ph.range[0] + 1) / 52) * 100;
              return (
                <div key={ph.name} className="grid items-center gap-4 md:grid-cols-[200px_1fr]">
                  <div><div className="text-[15px] font-semibold">{ph.name}</div><div className="text-[12.5px] text-[#8b8b95]">{ph.note}</div></div>
                  <div className="relative h-10 rounded-xl bg-white/[0.04]">
                    <div className="absolute inset-y-1.5 flex items-center rounded-lg px-3 font-mono text-[12px] font-semibold text-white transition-[width,opacity] duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)]"
                      style={{ left: `${left}%`, width: seen ? `${width}%` : '0%', opacity: seen ? 1 : 0, transitionDelay: `${i * 120}ms`, background: i === 0 ? '#e8282b' : i === 4 ? '#3f3f46' : 'rgb(232 40 43 / 55%)' }}>
                      W{ph.range[0]}–{ph.range[1]}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <div className="card-dark p-8">
            <h3 className="text-[20px] font-semibold">Payment only on written acceptance</h3>
            <div className="mt-6 flex h-3 overflow-hidden rounded-full">
              {MILESTONES.map((m, i) => <div key={m.at} style={{ width: `${m.pct}%`, background: `rgb(232 40 43 / ${100 - i * 16}%)` }} className="border-r-2 border-[#121214] last:border-0" />)}
            </div>
            <ol className="mt-6 space-y-3">
              {MILESTONES.map((m) => (
                <li key={m.at} className="flex items-center gap-4 text-[14.5px]"><span className="w-12 font-mono font-semibold text-white">{m.pct}%</span><span className="text-[#b4b4bd]">{m.at}</span></li>
              ))}
            </ol>
          </div>
          <div className="card-dark p-8">
            <h3 className="text-[20px] font-semibold">After go-live</h3>
            <div className="mt-6 space-y-4">
              <div className="rounded-2xl border border-white/10 p-5"><div className="flex justify-between"><span className="font-semibold">Warranty</span><span className="font-mono text-[#e8282b]">90 days</span></div><p className="mt-1 text-[13.5px] text-[#a1a1aa]">Defects against the signed scope, free.</p></div>
              <div className="rounded-2xl border border-white/10 p-5"><div className="flex justify-between"><span className="font-semibold">Core support</span><span className="font-mono">PKR 360k/yr</span></div><p className="mt-1 text-[13.5px] text-[#a1a1aa]">2 planned days a month · critical outage answered within 4 business hours.</p></div>
              <div className="rounded-2xl border border-white/10 p-5"><div className="flex justify-between"><span className="font-semibold">Enhanced support</span><span className="font-mono">PKR 600k/yr</span></div><p className="mt-1 text-[13.5px] text-[#a1a1aa]">3 planned days a month · 2 business hours on critical outages · quarterly restore reviews.</p></div>
            </div>
          </div>
        </div>
        <p className="mt-6 text-[13px] text-[#71717a]">All prices before applicable taxes. Hosting, SQL Server licences, devices and payment-provider fees are quoted separately at discovery exit. GCCI owns its data and the paid-for GCCI-specific code.</p>
      </div>
    </section>
  );
}

/* ---------------- 9 · Team ---------------- */
export function Team() {
  return (
    <section id="team" className="section paper">
      <div className="wrap">
        <div className="eyebrow">09 · The people accountable</div>
        <h2 className="h-section mt-5 max-w-[760px]">Named owners, not a faceless vendor.</h2>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {TEAM.map((t, i) => (
            <AnimatedContent key={t.name} distance={50} delay={i * 0.1}>
              <article className="card-light h-full p-8">
                <div className="grid size-16 place-items-center rounded-2xl bg-[#0a0a0b] font-[family-name:var(--font-display)] text-[22px] font-bold text-white">
                  {t.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}
                </div>
                <h3 className="mt-8 text-[24px] font-semibold">{t.name}</h3>
                <div className="mt-1 text-[14px] font-semibold text-[#e8282b]">{t.role}</div>
                <p className="mt-4 text-[15px] leading-relaxed text-[#55555e]">{t.body}</p>
              </article>
            </AnimatedContent>
          ))}
        </div>
        <p className="mt-8 max-w-[760px] text-[15px] leading-relaxed text-[#55555e]">Before award, BugChase provides named .NET/Blazor engineers and QA owners with CVs, committed days per phase and backups, so GCCI can check capacity against the critical path.</p>
      </div>
    </section>
  );
}

/* ---------------- 10 · Close ---------------- */
export function Close() {
  const [ref, seen] = useInView<HTMLDivElement>('0px 0px -25% 0px');
  return (
    <section id="close" className="relative overflow-hidden pt-32 pb-28">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="wrap relative text-center">
        <div className="eyebrow justify-center">10 · The next step</div>
        <div ref={ref} className="mx-auto mt-6 h-[clamp(140px,20vw,260px)] max-w-[1100px]">
          {seen && <ParticleText text="Let's build it." color="#f4f4f5" highlightColor="#e8282b" fontSize="clamp(3rem, 10vw, 8.5rem)" fontWeight={700} fontFamily="sora, sans-serif" density={3} particleSize={2} intro="gather" />}
        </div>
        <p className="lede mx-auto mt-6 text-center">Approve the four-week discovery. In a month, GCCI sees its own fee traced from invoice to bank to statements, and decides with evidence in hand.</p>
        <ClickSpark sparkColor="#e8282b" sparkCount={10} sparkRadius={34} sparkSize={12}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 p-4">
            <a href={CONTACT_HREF} className="btn btn-primary">Approve discovery <ArrowRight className="size-4" /></a>
            <a href="#top" className="btn btn-ghost"><Mail className="size-4" />Back to the start</a>
          </div>
        </ClickSpark>
        <div className="mt-20 flex flex-wrap items-center justify-center gap-6 text-[13px] text-[#71717a]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <span className="flex items-center gap-2.5"><img src="/brand/bugchase-mark.png" alt="" className="h-9 w-auto" /><span className="font-[family-name:var(--font-display)] text-[17px] font-bold text-white">Bug<span className="text-[#e8282b]">Chase</span></span></span>
          <span className="text-[#3f3f46]">×</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/gcci-logo.png" alt="Gujranwala Chamber of Commerce & Industry" className="h-10 rounded-md bg-white px-2 py-1" />
          <span className="basis-full">Prepared by BugChase for GCCI · Revision 3 · 2026</span>
        </div>
      </div>
    </section>
  );
}
