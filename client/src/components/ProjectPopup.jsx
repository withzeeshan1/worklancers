import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, m } from 'framer-motion';
import { Check, MessageCircle, X } from 'lucide-react';
import { services } from '../services/content';
import { LEAD_SENT_KEY } from '../services/api';
import { whatsappLink } from '../utils/config';

// A small card that slides in once a visitor has spent 30 seconds on the site. It lists what
// clients can expect and lets them pick what they need in one click: that opens the contact form
// with the service filled in, and the lead email then says "Source: popup".
//
// When it shows:
// - after 30 seconds of the tab being visible, counted across all pages of the visit (a reload keeps the count)
// - at most once every 7 days in the same browser
// - never on the Contact page, never after the visitor has sent any form, never while they are typing

const DELAY_MS = 30_000;
const REPEAT_AFTER_MS = 7 * 24 * 60 * 60 * 1000;
const TIME_KEY = 'wl:timeOnSite'; // sessionStorage: ms spent on the site during this visit
const SHOWN_KEY = 'wl:popupShownAt'; // localStorage: when the card was last shown
const HIDDEN_ON = ['/contact'];

// [short text for phones (two columns, keeps the card small), full text for larger screens]
const promises = [
  ['Reply within 24h', 'A reply within 24 hours'],
  ['Fixed-price quote', 'A fixed-price quote before we start'],
  ['Weekly progress', 'Weekly progress you can see'],
  ['You own the code', 'You own the code and designs'],
];

// [button text, service pre-selected on the contact form] (must match the form's options)
const serviceTitle = (slug) => services.find((s) => s.slug === slug)?.title;
const choices = [
  ['Website', serviceTitle('web-development')],
  ['Mobile app', serviceTitle('mobile-app-development')],
  ['Custom software', 'Custom Software Development'],
  ['CRM', serviceTitle('crm-development')],
  ['AI & automation', serviceTitle('ai-automation')],
  ['Something else', 'Other'],
];

// Storage can be blocked (private windows, strict privacy settings): then the card simply works per page view.
const read = (store, key) => { try { return Number(window[store].getItem(key)) || 0; } catch { return 0; } };
const write = (store, key, value) => { try { window[store].setItem(key, String(value)); } catch { /* storage unavailable */ } };
const isTyping = () => document.activeElement?.matches?.('input, textarea, select, [contenteditable="true"]');

// `onVisibleChange(visible)`: lets the layout move other left-side elements (the social bar) out of the way.
// `paused`: hides the card for a while (the phone menu is open); it comes back afterwards.
export default function ProjectPopup({ onVisibleChange, paused = false }) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const visible = open && !paused && !HIDDEN_ON.includes(pathname);
  useEffect(() => { onVisibleChange?.(visible); }, [visible, onVisibleChange]);
  const pathRef = useRef(pathname);
  const spentRef = useRef(0); // ms on the site so far
  useEffect(() => { pathRef.current = pathname; }, [pathname]);

  useEffect(() => {
    const recentlyShown = () => Date.now() - read('localStorage', SHOWN_KEY) < REPEAT_AFTER_MS;
    const alreadyContacted = () => read('localStorage', LEAD_SENT_KEY) > 0;
    if (recentlyShown() || alreadyContacted()) return undefined;

    spentRef.current = read('sessionStorage', TIME_KEY);
    const tick = setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      spentRef.current += 1000;
      write('sessionStorage', TIME_KEY, spentRef.current);
      // Not yet, or not a good moment: keep waiting.
      if (spentRef.current < DELAY_MS || HIDDEN_ON.includes(pathRef.current) || isTyping()) return;
      clearInterval(tick);
      if (recentlyShown() || alreadyContacted()) return; // shown in another tab, or a form was sent meanwhile
      write('localStorage', SHOWN_KEY, Date.now());
      setOpen(true);
    }, 1000);
    return () => clearInterval(tick);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <AnimatePresence>
      {visible && (
        <m.aside key="project-popup" role="dialog" aria-labelledby="project-popup-title"
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }} transition={{ type: 'spring', stiffness: 260, damping: 26 }}
          className="fixed inset-x-3 bottom-3 z-[55] overflow-hidden rounded-xl2 border border-white/10 bg-card/95 shadow-2xl shadow-black/60 backdrop-blur-xl sm:inset-x-auto sm:bottom-5 sm:left-5 sm:w-[390px]">
          <div className="h-0.5 bg-gradient-to-r from-violet-500 via-fuchsia-400 to-sky-400" aria-hidden="true" />
          <div className="p-4 sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p id="project-popup-title" className="text-base font-semibold text-fg sm:text-lg">Planning a project?</p>
                <p className="mt-0.5 text-sm text-muted">Here’s what to expect from Worklancer:</p>
              </div>
              <button type="button" onClick={close} aria-label="Close" className="-mr-1.5 -mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full text-muted transition hover:bg-white/10 hover:text-fg">
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5 text-sm text-ink sm:grid-cols-1">
              {promises.map(([short, full]) => (
                <li key={full} className="flex items-start gap-2">
                  <Check size={16} className="mt-0.5 shrink-0 text-emerald-400" aria-hidden="true" />
                  <span className="sm:hidden">{short}</span><span className="hidden sm:inline">{full}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm font-medium text-fg sm:mt-4">What do you need?</p>
            <div className="mt-2 flex flex-wrap gap-1.5 sm:gap-2">
              {choices.map(([label, service]) => (
                <Link key={label} to="/contact" state={{ service, source: 'popup' }} onClick={close}
                  className="rounded-full border border-line bg-white/[0.04] px-3 py-1 text-[13px] text-fg transition hover:border-violet-400/50 hover:bg-violet-500/15 sm:px-3.5 sm:py-1.5 sm:text-sm">{label}</Link>
              ))}
            </div>
            <a href={whatsappLink('Hello Worklancer, I am planning a project and would like to talk.')} target="_blank" rel="noreferrer" onClick={close}
              className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-fg sm:mt-4">
              <MessageCircle size={15} className="text-[#25D366]" aria-hidden="true" /> or chat with us on WhatsApp
            </a>
          </div>
        </m.aside>
      )}
    </AnimatePresence>
  );
}
