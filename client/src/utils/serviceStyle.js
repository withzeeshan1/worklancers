// Shared look of the service cards (ServiceCard and the home page's audit card).

// Each service has its own colour: the icon badge, the corner glow, the large faint icon in the
// background and the hover border all use it. `rgb` is "R G B" so it can take any opacity.
const accents = {
  'ai-automation': { rgb: '168 85 247', badge: 'from-violet-500 to-fuchsia-500' },
  'web-development': { rgb: '56 189 248', badge: 'from-sky-400 to-blue-600' },
  'mobile-app-development': { rgb: '34 211 238', badge: 'from-cyan-400 to-teal-600' },
  'graphic-design-branding': { rgb: '244 114 182', badge: 'from-pink-400 to-rose-600' },
  'digital-marketing-seo': { rgb: '251 191 36', badge: 'from-amber-400 to-orange-600' },
  'ecommerce-solutions': { rgb: '52 211 153', badge: 'from-emerald-400 to-green-600' },
  'crm-development': { rgb: '129 140 248', badge: 'from-indigo-400 to-violet-600' },
};
export const accentFor = (slug) => accents[slug] || accents['ai-automation'];

// Shared card shape (border colour and background are added by each card).
export const serviceCardClass = 'spotlight group relative flex h-full flex-col overflow-hidden rounded-xl2 border p-6 sm:min-h-[300px] sm:p-7 transition duration-300 hover:-translate-y-1 hover:border-[rgb(var(--accent)/0.45)] hover:shadow-[0_30px_60px_-30px_rgb(var(--accent)/0.55)]';
