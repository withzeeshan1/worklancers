import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Play, VolumeX } from 'lucide-react';
import Reveal from './Reveal';
import { Section, SectionHeading } from './ui';

// YouTube's privacy-enhanced player (also allowed in security-headers.js: frame-src and autoplay).
const YT = 'https://www.youtube-nocookie.com';

const noop = () => () => {};
const prefersQuiet = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches || Boolean(navigator.connection?.saveData);

// Home-page video section for a YouTube video.
// - Nothing loads from YouTube until the section is half on screen; then the player starts muted and
//   on loop (browsers only allow autoplay without sound).
// - "Tap for sound" turns the sound on and restarts the video from the top. After that, YouTube's own
//   controls take over.
// - It pauses when scrolled out of view (so sound never plays off-screen) and resumes on the way back.
// - Visitors who asked for reduced motion or to save data get a play button instead of autoplay.
// The page talks to the player with YouTube's postMessage protocol (enablejsapi=1), so no YouTube
// script runs on the page itself.
export default function VideoShowcase({ videoId, title, poster, eyebrow, heading, text, id }) {
  const boxRef = useRef(null);
  const frameRef = useRef(null);
  const [mode, setMode] = useState(null); // null = not loaded yet, 'auto' = muted autoplay, 'click' = started by a click
  // Reduced motion / data saver: wait for a click. False while pre-rendering (the browser decides).
  const manual = useSyncExternalStore(noop, prefersQuiet, () => false);
  const [muted, setMuted] = useState(true);
  const [soundAsked, setSoundAsked] = useState(false);
  const [showPoster, setShowPoster] = useState(true);
  const modeRef = useRef(null);
  const playingRef = useRef(false);
  const mutedRef = useRef(true);
  const pausedByScroll = useRef(false);

  const send = (func, args = []) =>
    frameRef.current?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args }), YT);

  const start = (how) => {
    if (modeRef.current) return;
    modeRef.current = how;
    setMode(how);
    if (how === 'click') { mutedRef.current = false; setMuted(false); setSoundAsked(true); }
  };

  // Start when half on screen; pause when it leaves the screen, resume when it comes back.
  useEffect(() => {
    const quiet = prefersQuiet();
    const box = boxRef.current;
    if (!box) return undefined;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= 0.5) {
        if (!modeRef.current) { if (!quiet) start('auto'); }
        else if (pausedByScroll.current) { pausedByScroll.current = false; send('playVideo'); }
      } else if (!entry.isIntersecting && playingRef.current) {
        pausedByScroll.current = true;
        send('pauseVideo');
      }
    }, { threshold: [0, 0.5] });
    io.observe(box);
    return () => io.disconnect();
  }, []);

  // Follow the player's state (playing? muted?) from the messages it posts back.
  useEffect(() => {
    if (!mode) return undefined;
    const onMessage = (e) => {
      if (e.origin !== YT || e.source !== frameRef.current?.contentWindow) return;
      let data;
      try { data = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch { return; }
      const info = data?.info;
      if (data?.event === 'onStateChange' && typeof info === 'number') playingRef.current = info === 1;
      // YouTube switches its auto-generated captions on for muted autoplay. They misspell the brand
      // ("Workins") and cover the video, and the ad has its own on-screen text, so drop them when the
      // player is ready and whenever muted playback (re)starts, e.g. on each loop. Once the sound is
      // on they're left alone, so visitors can turn CC on from the player's controls.
      if (data?.event === 'onReady' || data?.event === 'initialDelivery') send('unloadModule', ['captions']);
      if ((data?.event === 'infoDelivery' || data?.event === 'initialDelivery') && info && typeof info === 'object') {
        if (typeof info.muted === 'boolean') { mutedRef.current = info.muted; setMuted(info.muted); }
        if (typeof info.playerState === 'number') {
          const started = info.playerState === 1 && !playingRef.current;
          playingRef.current = info.playerState === 1;
          if (info.playerState === 1) setShowPoster(false);
          if (started && mutedRef.current) send('unloadModule', ['captions']);
        }
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [mode]);

  // Ask the player to report its state. It only answers once it is ready, so ask a few times.
  const onFrameLoad = () => {
    let tries = 0;
    const listen = () => {
      frameRef.current?.contentWindow?.postMessage(JSON.stringify({ event: 'listening', id: 'wl-video', channel: 'widget' }), YT);
      if (++tries < 8) setTimeout(listen, 500);
    };
    listen();
    // If the player never reports back (blocked, offline), don't leave the poster covering it.
    setTimeout(() => setShowPoster(false), 3000);
  };

  const soundOn = () => {
    setSoundAsked(true); // the overlay goes either way; if a browser refuses, YouTube's own mute button is there
    mutedRef.current = false;
    setMuted(false);
    send('unMute');
    send('setVolume', [100]);
    send('seekTo', [0, true]);
    send('playVideo');
  };

  const src = mode && `${YT}/embed/${videoId}?${new URLSearchParams({
    autoplay: '1',
    mute: mode === 'auto' ? '1' : '0',
    loop: '1',
    playlist: videoId, // loop only works with a playlist, even for one video
    playsinline: '1',
    rel: '0',
    cc_load_policy: '0',
    iv_load_policy: '3',
    enablejsapi: '1',
    origin: window.location.origin,
  })}`;

  return (
    <Section id={id} className="relative overflow-hidden">
      <SectionHeading eyebrow={eyebrow} title={heading} text={text} />
      <Reveal className="relative mx-auto max-w-5xl">
        <div className="pointer-events-none absolute inset-x-[10%] -top-8 bottom-8 rounded-full bg-violet-600/25 blur-[100px]" aria-hidden="true" />
        <div ref={boxRef} className="relative aspect-video overflow-hidden rounded-xl2 border border-white/10 bg-black shadow-[0_30px_90px_-30px_rgb(139_92_246/0.6)]">
          {mode && (
            <iframe
              ref={frameRef}
              src={src}
              title={title}
              onLoad={onFrameLoad}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="absolute inset-0 h-full w-full"
            />
          )}

          <img src={poster} alt="" width="1280" height="720" loading="lazy" decoding="async"
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${showPoster ? 'opacity-100' : 'opacity-0'}`} />

          {manual && !mode && (
            <button type="button" onClick={() => start('click')} className="group/vid absolute inset-0 grid place-items-center bg-black/30 transition hover:bg-black/20">
              <span className="grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-[0_0_40px_rgb(139_92_246/0.7)] transition group-hover/vid:scale-105">
                <Play size={30} className="ml-1" fill="currentColor" aria-hidden="true" />
              </span>
              <span className="sr-only">Play video: {title}</span>
            </button>
          )}

          {mode === 'auto' && muted && !soundAsked && (
            <button type="button" onClick={soundOn} className="group/vid absolute inset-0 flex items-end justify-start p-2.5 sm:p-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/70 py-1.5 pl-1.5 pr-3 text-xs font-semibold text-white shadow-lg shadow-black/40 backdrop-blur-md transition group-hover/vid:border-white/30 group-hover/vid:bg-black/85 sm:gap-2.5 sm:py-2 sm:pl-2 sm:pr-4 sm:text-sm">
                <span className="relative grid h-6 w-6 place-items-center sm:h-7 sm:w-7" aria-hidden="true">
                  <span className="absolute inset-0 rounded-full bg-violet-500/50 motion-safe:animate-ping motion-safe:[animation-duration:1.8s]" />
                  <span className="relative grid h-full w-full place-items-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500"><VolumeX size={14} /></span>
                </span>
                Tap for sound
              </span>
            </button>
          )}
        </div>
      </Reveal>
    </Section>
  );
}
