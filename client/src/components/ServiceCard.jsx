import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { serviceIcons } from '../utils/icons';
import { accentFor, serviceCardClass } from '../utils/serviceStyle';

// The service's "logo": its icon on a glossy gradient tile, like an app icon.
export function IconBadge({ icon: Icon, badge }) {
  return (
    <span className={`relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${badge} text-white shadow-[0_12px_32px_-10px_rgb(var(--accent)/0.9)] ring-1 ring-inset ring-white/25 transition duration-300 group-hover:-rotate-3 group-hover:scale-105`}>
      <span aria-hidden="true" className="absolute inset-x-1 top-1 h-1/2 rounded-t-xl bg-gradient-to-b from-white/30 to-transparent" />
      <Icon size={26} strokeWidth={1.8} aria-hidden="true" className="relative" />
    </span>
  );
}

// Background of a card: a soft glow in the service colour in the top corner and the icon drawn
// very large and faint in the bottom corner (it turns a little on hover). Wide cards show a
// checklist there on large screens instead, so `wide` hides the big icon on those screens.
export function CardDecor({ icon: Icon, wide = false }) {
  return (
    <>
      <span aria-hidden="true" className="pointer-events-none absolute -left-24 -top-28 h-80 w-80 rounded-full bg-[radial-gradient(closest-side,rgb(var(--accent)/0.22),transparent)] opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
      <Icon aria-hidden="true" size={170} strokeWidth={0.9}
        className={`pointer-events-none absolute -bottom-16 -right-14 text-[rgb(var(--accent)/0.07)] transition duration-700 group-hover:-rotate-6 group-hover:scale-105 ${wide ? 'lg:hidden' : ''}`} />
    </>
  );
}

// "What's included" checklist, shown on wide cards on large screens.
export function Checklist({ title, items }) {
  return (
    <div className="relative hidden self-end rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 lg:block">
      <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">{title}</p>
      <ul className="mt-3 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm leading-snug text-ink">
            <span aria-hidden="true" className="mt-px grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[rgb(var(--accent)/0.16)] text-[rgb(var(--accent))]"><Check size={12} strokeWidth={3} /></span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Round arrow in the card's top-right corner; fills with the service colour on hover.
export function CardArrow() {
  return (
    <span aria-hidden="true" className="absolute right-5 top-5 grid h-9 w-9 sm:right-6 sm:top-6 place-items-center rounded-full border border-line text-muted transition duration-300 group-hover:border-transparent group-hover:bg-[rgb(var(--accent))] group-hover:text-white">
      <ArrowUpRight size={17} className="transition duration-300 group-hover:rotate-45" />
    </span>
  );
}

// Service card: the service's icon badge, title, one line and a few of its sub-services.
// `featured` cards are wide in the bento grids: on large screens they add a "What's included" list.
export default function ServiceCard({ service, featured = false }) {
  const Icon = serviceIcons[service.icon];
  const { rgb, badge } = accentFor(service.slug);
  const max = featured ? 4 : 3;
  const more = service.subs.length - max;
  return (
    <Link to={`/services/${service.slug}`} style={{ '--accent': rgb }} className={`${serviceCardClass} border-line bg-card`}>
      <CardDecor icon={Icon} wide={featured} />
      <CardArrow />
      <div className={`relative flex flex-1 flex-col ${featured ? 'lg:grid lg:grid-cols-[1.15fr_1fr] lg:gap-8' : ''}`}>
        <div className="flex flex-1 flex-col">
          <IconBadge icon={Icon} badge={badge} />
          <h3 className="mt-auto pt-7 text-xl sm:pt-10 sm:text-2xl">{service.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted sm:text-[15px]">{service.description}</p>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {service.subs.slice(0, max).map((s) => <span key={s} className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-ink">{s}</span>)}
            {more > 0 && <span className="px-1.5 py-1 text-xs text-muted">+{more} more</span>}
          </div>
        </div>
        {featured && <Checklist title="What's included" items={service.features.slice(0, 4)} />}
      </div>
    </Link>
  );
}
