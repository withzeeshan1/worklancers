import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import ServicePreview, { PreviewStage } from './ServicePreview';

const MAX_TAGS = 3;

// Service card: a small product-style preview of the service on top (see ServicePreview), the
// title and one line below. `featured` cards are wide in the bento grids and also list a few
// sub-services as tags.
export default function ServiceCard({ service, featured = false }) {
  const more = service.subs.length - MAX_TAGS;
  return (
    <Link to={`/services/${service.slug}`}
      className="spotlight group relative flex h-full flex-col overflow-hidden rounded-xl2 border border-line bg-card transition duration-300 hover:-translate-y-1 hover:border-white/15 hover:shadow-[0_30px_60px_-30px_rgb(139_92_246/0.45)]">
      <PreviewStage><ServicePreview slug={service.slug} wide={featured} /></PreviewStage>
      <div className="flex flex-1 flex-col p-6 pt-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg leading-snug sm:text-xl">{service.title}</h3>
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-muted transition duration-300 group-hover:border-violet-400/60 group-hover:bg-violet-500 group-hover:text-white" aria-hidden="true">
            <ArrowUpRight size={16} />
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>
        {featured && (
          <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
            {service.subs.slice(0, MAX_TAGS).map((s) => <span key={s} className="rounded-full border border-line bg-white/[0.03] px-2.5 py-1 text-xs text-ink">{s}</span>)}
            {more > 0 && <span className="rounded-full px-2 py-1 text-xs text-muted">+{more} more</span>}
          </div>
        )}
      </div>
    </Link>
  );
}
