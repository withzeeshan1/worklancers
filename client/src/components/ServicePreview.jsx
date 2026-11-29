import { Fragment } from 'react';
import { Bell, Bot, Check, CircleCheck, Database, MessageSquare, Search, ShoppingBag, Smartphone, Sparkles, TrendingUp } from 'lucide-react';

// Small product-style illustrations for the service cards, drawn with HTML/CSS instead of photos:
// sharp on every screen, tiny to download, and they move a little when the card is hovered.
// Purely decorative (the card's title and text say what the service is), so hidden from screen readers.
// `wide`: the card spans two columns on large screens, so the preview shows a second element there.
// (No gradient-clipped text here: Safari can't paint it inside elements that animate.)

const panel = 'rounded-xl border border-white/10 bg-[#0d0d16] shadow-[0_24px_48px_-24px_rgb(0_0_0/0.9)]';
const chip = 'flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#14141e] px-2.5 py-1.5 text-[10px] text-fg shadow-lg shadow-black/40';
const Bar = ({ className = '' }) => <span className={`block h-1.5 rounded-full ${className}`} />;
const Dots = () => <span className="flex gap-1">{[0, 1, 2].map((i) => <span key={i} className="h-1.5 w-1.5 rounded-full bg-white/15" />)}</span>;

// Circular score, like a Lighthouse result
function Ring({ value }) {
  const c = 2 * Math.PI * 10;
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 -rotate-90 shrink-0">
      <circle cx="12" cy="12" r="10" fill="none" strokeWidth="2.5" className="stroke-white/10" />
      <circle cx="12" cy="12" r="10" fill="none" strokeWidth="2.5" strokeLinecap="round" className="stroke-emerald-400" strokeDasharray={`${(value / 100) * c} ${c}`} />
    </svg>
  );
}

function Web({ wide }) {
  return (
    <>
      <div className={`${panel} absolute inset-x-5 -bottom-4 top-6 transition duration-500 group-hover:-translate-y-1.5 ${wide ? 'lg:right-auto lg:w-[60%]' : ''}`}>
        <div className="flex items-center gap-2 border-b border-white/[0.06] px-3 py-2">
          <Dots />
          <span className="truncate rounded-md bg-white/[0.05] px-2 py-0.5 text-[9px] text-muted">yourbusiness.com</span>
        </div>
        <div className="flex gap-3 p-3.5">
          <div className="flex-1 space-y-2">
            <Bar className="h-2.5 w-4/5 bg-gradient-to-r from-violet-400 to-fuchsia-300" />
            <Bar className="h-2.5 w-3/5 bg-white/25" />
            <Bar className="w-full bg-white/[0.07]" />
            <Bar className="w-4/5 bg-white/[0.07]" />
            <span className="!mt-3 block h-5 w-16 rounded-full bg-violet-500" />
          </div>
          <span className="h-[72px] w-[38%] rounded-lg bg-gradient-to-br from-sky-400/35 via-violet-500/25 to-fuchsia-400/25" />
        </div>
      </div>
      <div className={`${chip} absolute bottom-5 right-7 transition duration-500 group-hover:-translate-y-1 ${wide ? 'lg:hidden' : ''}`}>
        <Ring value={98} /><span><b className="font-semibold">98</b> <span className="text-muted">Page speed</span></span>
      </div>
      {wide && (
        <div className={`${panel} absolute right-6 top-6 hidden w-[32%] p-3 transition duration-500 group-hover:-translate-y-1 lg:block`}>
          <p className="text-[9px] uppercase tracking-wider text-muted">Site report</p>
          <div className="mt-2.5 grid grid-cols-3 gap-1 text-center">
            {[['Speed', 98], ['SEO', 100], ['Access', 100]].map(([label, v]) => (
              <span key={label} className="flex flex-col items-center gap-1">
                <span className="relative grid place-items-center"><Ring value={v} /><b className="absolute text-[8px] font-semibold text-fg">{v}</b></span>
                <span className="text-[9px] text-muted">{label}</span>
              </span>
            ))}
          </div>
          <p className="mt-2.5 flex items-center justify-center gap-1 rounded-lg bg-emerald-400/10 py-1 text-[9px] text-emerald-300"><Check size={10} />Ready for Google</p>
        </div>
      )}
    </>
  );
}

function Mobile() {
  return (
    <>
      <div className="absolute left-1/2 top-5 h-[200px] w-[112px] -translate-x-1/2 rounded-[22px] border border-white/15 bg-[#0d0d16] p-[5px] shadow-[0_24px_48px_-16px_rgb(0_0_0/0.9)] transition duration-500 group-hover:-translate-y-2 group-hover:-rotate-3">
        <div className="h-full overflow-hidden rounded-[17px] bg-gradient-to-b from-violet-900/60 via-[#0d0d16] to-[#0d0d16] px-2.5 pt-1.5">
          <span className="mx-auto block h-[5px] w-9 rounded-full bg-black" />
          <Bar className="mt-3 w-1/2 bg-white/30" />
          <Bar className="mt-1.5 h-2 w-3/4 bg-white/70" />
          <div className="mt-3 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 p-2">
            <Bar className="w-1/2 bg-white/60" />
            <Bar className="mt-1.5 h-2 w-3/4 bg-white/90" />
          </div>
          {[0, 1].map((i) => (
            <div key={i} className="mt-2 flex items-center gap-1.5">
              <span className="h-4 w-4 shrink-0 rounded-md bg-white/10" />
              <span className="flex-1 space-y-1"><Bar className="w-3/4 bg-white/20" /><Bar className="w-1/2 bg-white/10" /></span>
            </div>
          ))}
        </div>
      </div>
      <div className={`${chip} absolute left-1/2 top-11 ml-10 transition duration-500 group-hover:translate-x-1`}>
        <span className="grid h-4 w-4 place-items-center rounded-md bg-violet-500"><Bell size={9} className="text-white" /></span>New order <span className="text-muted">now</span>
      </div>
      <div className={`${chip} absolute right-1/2 top-[108px] mr-10 transition duration-500 group-hover:-translate-x-1`}>
        <Smartphone size={11} className="text-violet-300" />iOS + Android
      </div>
    </>
  );
}

function Brand() {
  const swatches = ['bg-violet-500', 'bg-fuchsia-400', 'bg-sky-400', 'bg-emerald-400', 'bg-white'];
  return (
    <div className="absolute inset-x-5 -bottom-4 top-6 grid grid-cols-[96px_1fr] gap-2.5">
      <div className={`${panel} grid place-items-center`}>
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-sky-400 shadow-[0_0_30px_rgb(168_85_247/0.45)] transition duration-500 group-hover:rotate-6 group-hover:scale-105">
          <Sparkles size={22} className="text-white" />
        </span>
      </div>
      <div className={`${panel} flex flex-col justify-between p-3 pb-7`}>
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-serif text-4xl italic leading-none text-fg">Aa</span>
          <span className="text-right text-[9px] leading-tight text-muted">Brand<br />typeface</span>
        </div>
        <div className="flex">
          {swatches.map((c, i) => <span key={c} className={`h-6 w-6 rounded-full border-2 border-[#0d0d16] transition-all duration-500 ${c} ${i ? '-ml-2 group-hover:ml-0.5' : ''}`} />)}
        </div>
      </div>
    </div>
  );
}

function Seo({ wide }) {
  return (
    <>
      <div className={`absolute inset-x-5 top-6 space-y-2 ${wide ? 'lg:right-auto lg:w-[55%]' : ''}`}>
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-[#0d0d16] px-3 py-1.5 text-[10px] text-ink">
          <Search size={11} className="text-muted" />web design company near me
        </div>
        <div className={`${panel} border-violet-400/30 p-3 transition duration-500 group-hover:-translate-y-1`}>
          <div className="flex items-center gap-1.5 text-[9px] text-emerald-300">
            <span className="h-3.5 w-3.5 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500" />yourbusiness.com
            <span className="ml-auto rounded-full bg-emerald-400/15 px-1.5 py-0.5 text-[8px] font-medium">Top result</span>
          </div>
          <Bar className="mt-2 h-2 w-4/5 bg-sky-300/70" />
          <Bar className="mt-1.5 w-full bg-white/[0.08]" />
          <Bar className="mt-1 w-3/4 bg-white/[0.08]" />
        </div>
        <div className="space-y-1.5 px-3 opacity-60"><Bar className="h-2 w-2/3 bg-sky-300/25" /><Bar className="w-5/6 bg-white/[0.06]" /></div>
      </div>
      {wide && (
        <div className={`${panel} absolute right-6 top-6 hidden w-[36%] p-3 lg:block`}>
          <div className="flex items-center justify-between text-[9px] text-muted">
            Website visitors<span className="flex items-center gap-0.5 text-emerald-300"><TrendingUp size={10} />Growing</span>
          </div>
          <svg viewBox="0 0 200 80" preserveAspectRatio="none" className="mt-2 h-[84px] w-full">
            <defs>
              <linearGradient id="wl-seo-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a78bfa" stopOpacity="0.45" /><stop offset="1" stopColor="#a78bfa" stopOpacity="0" /></linearGradient>
              <linearGradient id="wl-seo-line" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a78bfa" /><stop offset="1" stopColor="#38bdf8" /></linearGradient>
            </defs>
            <path d="M0 72 C 30 68 45 62 70 57 S 110 46 130 37 S 170 15 200 6 L 200 80 L 0 80 Z" fill="url(#wl-seo-fill)" />
            <path d="M0 72 C 30 68 45 62 70 57 S 110 46 130 37 S 170 15 200 6" fill="none" stroke="url(#wl-seo-line)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
      )}
    </>
  );
}

function Store() {
  return (
    <>
      <div className={`${panel} absolute left-1/2 top-6 w-[150px] -translate-x-[72%] p-2.5 transition duration-500 group-hover:-translate-y-1`}>
        <div className="grid h-[72px] place-items-center rounded-lg bg-gradient-to-br from-fuchsia-500/35 via-violet-500/25 to-sky-400/25">
          <ShoppingBag size={26} className="text-white/85" />
        </div>
        <Bar className="mt-2.5 h-2 w-3/4 bg-white/40" />
        <div className="mt-2 flex items-center justify-between">
          <span className="text-[11px] font-semibold text-fg">$49.00</span>
          <span className="rounded-full bg-violet-500 px-2 py-0.5 text-[9px] font-medium text-white">Add to cart</span>
        </div>
      </div>
      <div className={`${chip} absolute left-1/2 top-[92px] ml-5 border-emerald-400/25 transition duration-500 group-hover:-translate-y-1.5`}>
        <CircleCheck size={12} className="text-emerald-400" />Order placed
      </div>
    </>
  );
}

function Ai({ wide }) {
  const flow = [[MessageSquare, 'New message'], [Sparkles, 'AI writes the reply'], [Database, 'Lead saved to CRM']];
  return (
    <>
      <div className={`absolute inset-x-5 top-6 space-y-2 ${wide ? 'lg:right-auto lg:w-[52%]' : ''}`}>
        <p className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-md bg-white/[0.08] px-3 py-1.5 text-[10px] text-fg">Do you deliver on Sundays?</p>
        <div className="flex items-end gap-1.5">
          <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500"><Bot size={11} className="text-white" /></span>
          <p className="max-w-[85%] rounded-2xl rounded-bl-md border border-violet-400/25 bg-violet-500/15 px-3 py-1.5 text-[10px] leading-snug text-fg transition duration-500 group-hover:border-violet-400/50">Yes! Order before 2 pm and it arrives the same day.</p>
        </div>
        <p className="pl-7 text-[9px] text-muted">AI assistant · replied instantly</p>
      </div>
      {wide && (
        <div className="absolute right-6 top-6 hidden w-[36%] flex-col lg:flex">
          {flow.map(([Icon, label], i) => (
            <Fragment key={label}>
              {i > 0 && <span className="mx-auto h-3 w-px bg-violet-400/50" />}
              <span className={`${panel} flex items-center gap-2 px-3 py-1.5 text-[10px] text-ink transition duration-500 group-hover:border-violet-400/30`} style={{ transitionDelay: `${i * 80}ms` }}>
                <Icon size={12} className="text-violet-300" />{label}
              </span>
            </Fragment>
          ))}
        </div>
      )}
    </>
  );
}

function Crm({ wide }) {
  // [column, number of deals, card bar widths]
  const columns = [['New lead', 5, ['w-3/4', 'w-1/2']], ['Contacted', 3, ['w-2/3']], ['Proposal', 2, ['w-3/5', 'w-1/2']], ['Won', 4, ['w-2/3']]];
  return (
    <div className={`absolute inset-x-5 top-6 grid grid-cols-3 gap-2 ${wide ? 'lg:grid-cols-4' : ''}`}>
      {columns.map(([name, count, cards], ci) => (
        <div key={name} className={ci === 1 ? `hidden ${wide ? 'lg:block' : ''}` : ''}>
          <p className="mb-1.5 flex items-center justify-between text-[9px] uppercase tracking-wider text-muted">{name}<span>{count}</span></p>
          <div className="space-y-1.5">
            {cards.map((w, j) => (
              <div key={w + j} className={`${panel} p-2 ${name === 'Won' ? 'border-emerald-400/25' : ''} ${name === 'Proposal' && j === 0 ? 'transition duration-500 group-hover:translate-x-2 group-hover:rotate-2' : ''}`}>
                <div className="flex items-center gap-1.5">
                  <span className="h-3.5 w-3.5 shrink-0 rounded-full bg-gradient-to-br from-sky-400 to-violet-500" />
                  <Bar className={`${w} bg-white/25`} />
                  {name === 'Won' && <Check size={10} className="ml-auto shrink-0 text-emerald-400" />}
                </div>
                <Bar className="mt-1.5 w-1/2 bg-white/10" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// For the home page's "Not sure where to start?" card: a website audit checklist
export function AuditPreview() {
  const rows = [['Page speed', true], ['Mobile layout', true], ['Google titles', false], ['Contact buttons', false]];
  return (
    <div className={`${panel} absolute inset-x-5 top-6 border-violet-400/25 p-3`}>
      <p className="mb-2 flex items-center justify-between text-[9px] uppercase tracking-wider text-muted">Free website audit<span className="normal-case tracking-normal text-violet-300">yourbusiness.com</span></p>
      <div className="space-y-1.5">
        {rows.map(([label, good], i) => (
          <div key={label} className="flex items-center gap-2 text-[10px] text-ink transition duration-500 group-hover:translate-x-1" style={{ transitionDelay: `${i * 50}ms` }}>
            <span className={`grid h-4 w-4 place-items-center rounded-full ${good ? 'bg-emerald-400/15 text-emerald-400' : 'bg-amber-400/15 text-amber-300'}`}>
              {good ? <Check size={9} /> : <span className="h-1 w-1 rounded-full bg-current" />}
            </span>
            {label}
            <span className={`ml-auto text-[9px] ${good ? 'text-muted' : 'text-amber-300'}`}>{good ? 'Good' : 'Fix'}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// The stage every preview sits on: a faint dot grid and a violet glow (a gradient, not a blur filter,
// which is costly on phones), fading into the card below.
export function PreviewStage({ children, className = '' }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none relative h-44 shrink-0 overflow-hidden border-b border-line bg-gradient-to-b from-white/[0.025] to-transparent ${className}`}>
      <span className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.07)_1px,transparent_1px)] [background-size:14px_14px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
      <span className="absolute inset-0 bg-[radial-gradient(closest-side,rgb(139_92_246/0.2),transparent)]" />
      <span className="absolute inset-0 bg-[radial-gradient(closest-side,rgb(168_85_247/0.18),transparent)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      {children}
      <span className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-card to-transparent" />
    </div>
  );
}

const previews = {
  'web-development': Web,
  'mobile-app-development': Mobile,
  'graphic-design-branding': Brand,
  'digital-marketing-seo': Seo,
  'ecommerce-solutions': Store,
  'ai-automation': Ai,
  'crm-development': Crm,
};

export default function ServicePreview({ slug, wide = false }) {
  const Preview = previews[slug];
  return Preview ? <Preview wide={wide} /> : null;
}
