import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, m } from 'framer-motion';
import { Play, X } from 'lucide-react';
import { introVideo as INTRO_VIDEO } from '../services/content';

const noop = () => () => {};

// Animated "Watch video" button (hero) that opens the ad in a player. Nothing downloads until it's clicked.
export default function WatchVideo({ className = '' }) {
  const [version, setVersion] = useState(null); // null = closed, otherwise 'wide' or 'tall'
  // false while pre-rendering and hydrating, true in the browser afterwards (the player lives in document.body)
  const inBrowser = useSyncExternalStore(noop, () => true, () => false);
  const openerRef = useRef(null);
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const videoRef = useRef(null);

  const open = () => setVersion(window.matchMedia('(orientation: portrait) and (max-width: 767px)').matches ? 'tall' : 'wide');
  const close = () => setVersion(null);

  useEffect(() => {
    if (!version) return undefined;
    const opener = openerRef.current;
    closeRef.current?.focus();
    // Start playing right away (the visitor's click allows sound). The autoplay attribute alone doesn't
    // start reliably everywhere; if a browser still refuses, the player's own play button is there.
    videoRef.current?.play().catch(() => {});
    const scroll = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setVersion(null);
      // keep keyboard focus inside the player (close button and video controls)
      if (e.key === 'Tab' && dialogRef.current) {
        const items = [...dialogRef.current.querySelectorAll('button, video')];
        const first = items[0], last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    const player = videoRef.current;
    return () => {
      document.removeEventListener('keydown', onKey);
      player?.pause(); // stop the sound at once, while the player fades out
      document.body.style.overflow = scroll;
      opener?.focus();
    };
  }, [version]);

  const video = version && INTRO_VIDEO[version];

  return (
    <>
      <button ref={openerRef} type="button" onClick={open} aria-haspopup="dialog"
        className={`group/play inline-flex items-center gap-3 rounded-full border border-white/15 bg-black/40 py-2 pl-2 pr-6 text-base font-semibold text-white shadow-lg shadow-black/30 backdrop-blur-md transition hover:border-white/30 hover:bg-black/60 ${className}`}>
        <span className="relative grid h-10 w-10 place-items-center" aria-hidden="true">
          <span className="absolute inset-0 rounded-full bg-violet-500/50 motion-safe:animate-ping motion-safe:[animation-duration:1.8s]" />
          <span className="absolute -inset-1.5 rounded-full bg-violet-500/25 blur-md" />
          <span className="relative grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-[0_0_24px_rgb(139_92_246/0.7)] transition duration-300 group-hover/play:scale-110">
            <Play size={17} fill="currentColor" className="ml-0.5" />
          </span>
        </span>
        Watch video <span className="font-normal text-slate-300">0:{INTRO_VIDEO.seconds}</span>
      </button>

      {/* The player is placed at the end of the page (portal), so the hero's animations can't offset it.
          The larger top padding keeps a strip free for the close button, so it never covers the video's own
          controls (on iPhones it sat on the volume button). The video is sized to the visible screen height
          (dvh) as well as the width, so it also fits on a phone held sideways. */}
      {inBrowser && createPortal(
        <AnimatePresence>
          {video && (
            <m.div key="intro-video" ref={dialogRef} role="dialog" aria-modal="true" aria-label="Worklancer in 31 seconds"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
              onClick={close} className="fixed inset-0 z-[70] grid place-items-center bg-black/85 px-4 pb-4 pt-20 backdrop-blur-sm sm:px-10 sm:pb-10 sm:pt-24">
              <m.div initial={{ scale: 0.94, y: 24 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: 12 }} transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                onClick={(e) => e.stopPropagation()}
                className={`relative overflow-hidden rounded-2xl border border-white/10 bg-black shadow-[0_40px_120px_-20px_rgb(139_92_246/0.5)] ${version === 'tall' ? 'aspect-[9/16] h-[min(calc(100dvh-6rem),calc((100vw-2rem)*16/9))]' : 'aspect-video w-[min(100%,72rem,calc((100dvh-6rem)*16/9))] sm:w-[min(100%,72rem,calc((100dvh-8.5rem)*16/9))]'}`}>
                <video ref={videoRef} src={video.src} poster={video.poster} controls autoPlay playsInline className="h-full w-full bg-black" />
              </m.div>
              <button ref={closeRef} type="button" onClick={close} aria-label="Close video"
                className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20 sm:right-6 sm:top-6">
                <X size={22} aria-hidden="true" />
              </button>
            </m.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}
