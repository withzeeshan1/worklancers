import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, m } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Button } from './ui';
import Logo from './Logo';

const links = [['/', 'Home'], ['/services', 'Services'], ['/custom-software', 'Software'], ['/portfolio', 'Work'], ['/about', 'About'], ['/team', 'Team'], ['/blog', 'Blog'], ['/contact', 'Contact']];

export { default as Logo } from './Logo';

// Floating glass "pill" navbar.
// `onMenuChange(open)`: lets the layout keep the project popup away while the phone menu is open.
export default function Navbar({ onMenuChange }) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // The menu closes whenever the page changes, however that happens (a menu link, the logo,
  // the browser's Back button, a link in the popup).
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }
  useEffect(() => { onMenuChange?.(open); }, [open, onMenuChange]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  return (
    // While the phone menu is open it sits above the floating WhatsApp button (z-50) and the popup (z-55).
    <header className={`sticky top-0 px-3 pt-3 sm:px-6 ${open ? 'z-[65]' : 'z-40'}`}>
      <nav aria-label="Main"
        className={`mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full border px-3 pl-5 transition-all duration-500 ${scrolled || open ? 'border-white/10 bg-[#0B0B12]/85 shadow-lg shadow-black/40 backdrop-blur-xl' : 'border-white/10 bg-black/40 backdrop-blur-md'}`}>
        <Link to="/" aria-label="Worklancer home" onClick={() => { setOpen(false); scrollToTop(); }}><Logo /></Link>
        <div className="hidden items-center gap-1 lg:flex">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={() => { if (to === '/') scrollToTop(); }} className={({ isActive }) => `relative rounded-full px-2.5 py-1.5 text-sm font-medium transition xl:px-3.5 ${isActive ? 'text-white' : 'text-slate-300 hover:text-white'}`}>
              {({ isActive }) => (
                <>
                  {isActive && <m.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white/[0.12] ring-1 ring-white/15" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                  <span className="relative">{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Button to="/contact" className="hidden whitespace-nowrap !px-4 !py-2 sm:inline-flex">Start a project <ArrowUpRight size={15} className="transition group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" /></Button>
          <button className="grid h-10 w-10 place-items-center rounded-full text-fg hover:bg-white/5 lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          // max-h + overflow: on short screens (a phone held sideways) the menu scrolls inside itself, so
          // every link stays reachable even though the header is pinned to the top.
          <m.div initial={{ opacity: 0, y: -10, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.98 }}
            className="mx-auto mt-2 max-h-[calc(100dvh-6rem)] max-w-6xl overflow-y-auto overscroll-contain rounded-3xl border border-line bg-surface/90 p-4 shadow-soft backdrop-blur-xl lg:hidden">
            <div className="flex flex-col">
              {links.map(([to, label], i) => (
                <m.div key={to} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                  <NavLink to={to} end={to === '/'} onClick={() => { setOpen(false); if (to === '/') scrollToTop(); }}
                    className={({ isActive }) => `block rounded-xl px-4 py-3 text-base font-medium ${isActive ? 'bg-white/[0.08] text-white' : 'text-slate-300'}`}>{label}</NavLink>
                </m.div>
              ))}
              <Button to="/contact" onClick={() => setOpen(false)} className="mt-3">Start a project</Button>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
