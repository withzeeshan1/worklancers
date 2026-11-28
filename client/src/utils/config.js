import { normalizeSiteUrl } from './siteUrl';

export const SITE = {
  name: 'WORKLANCER',
  tagline: 'We Build. We Design. We Grow.',
  email: import.meta.env.VITE_CONTACT_EMAIL || 'worklancer.org@gmail.com',
  whatsapp: import.meta.env.VITE_WHATSAPP_NUMBER || '923356665416',
  url: normalizeSiteUrl(import.meta.env.VITE_SITE_URL),
  web3formsKey: import.meta.env.VITE_WEB3FORMS_KEY || 'c7846b09-cd51-4d10-97f0-85c5e9142b5b',
  // Google reCAPTCHA v3 SITE key (public by design). The SECRET key belongs only in the Web3Forms dashboard.
  recaptchaSiteKey: import.meta.env.VITE_RECAPTCHA_SITE_KEY || '6LeJ1yMuAAAAAEHZhRZ4Hemu9PAY4-wqQ6gV8Zsm',
  // reCAPTCHA needs Web3Forms PRO: on the free plan Web3Forms refuses every submission that carries a
  // reCAPTCHA token. Switch this to true only after upgrading and saving the secret key in Web3Forms
  // (or set VITE_RECAPTCHA_ENABLED=true in the hosting settings).
  recaptchaEnabled: (import.meta.env.VITE_RECAPTCHA_ENABLED || 'false') === 'true',
  // Cloudflare Web Analytics token (cookie-free visitor counts). Empty = no analytics at all.
  // Get it from Cloudflare: Analytics & Logs > Web Analytics > Add a site.
  cfAnalyticsToken: (import.meta.env.VITE_CF_ANALYTICS_TOKEN || '').trim(),
};
// Official social profiles: shown as icons in the footer and listed for Google as the
// company's own profiles (schema "sameAs"). Icons for each `name` live in components/SocialIcons.jsx.
export const SOCIALS = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/company/worklancer.org/' },
  { name: 'Facebook', url: 'https://www.facebook.com/worklancer.org' },
  { name: 'Instagram', url: 'https://www.instagram.com/worklancerorg/' },
  { name: 'TikTok', url: 'https://www.tiktok.com/@worklancer.org' },
];

export const whatsappLink = (text = 'Hello Worklancer, I would like to discuss a project.') =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
