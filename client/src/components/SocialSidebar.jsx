import { m } from 'framer-motion';
import SocialIcons from './SocialIcons';

// Social icons fixed on the left, vertically centred, staying in place while the page scrolls.
// - 1360px and wider: floating icons with a thin line above and below, in the free margin.
// - 1024px to 1359px (e.g. laptops with Windows display scaling): docked to the screen edge as a slim
//   panel with smaller icons, so it only just reaches the page content (the text starts 32px in).
// - Below 1024px (phones, tablets): hidden; the footer icons are used there.
// `hidden`: fades out while the project popup is open, since both sit on the left. `invisible` also
// takes the links out of keyboard focus; CSS applies it only after the fade has finished.
export default function SocialSidebar({ hidden = false }) {
  return (
    <div className={`pointer-events-none fixed inset-y-0 left-0 z-40 hidden items-center transition-[opacity,visibility] duration-300 lg:flex min-[1360px]:left-4 ${hidden ? 'invisible opacity-0' : 'visible opacity-100'}`}>
      <m.nav aria-label="Worklancer on social media"
        initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto flex flex-col items-center gap-3 rounded-r-2xl border border-l-0 border-white/10 bg-card/80 p-1 shadow-xl shadow-black/40 backdrop-blur-md min-[1360px]:rounded-none min-[1360px]:border-0 min-[1360px]:bg-transparent min-[1360px]:p-0 min-[1360px]:shadow-none min-[1360px]:backdrop-blur-none">
        <span className="hidden h-14 w-px bg-gradient-to-b from-transparent to-white/25 min-[1360px]:block" aria-hidden="true" />
        <SocialIcons vertical />
        <span className="hidden h-14 w-px bg-gradient-to-t from-transparent to-white/25 min-[1360px]:block" aria-hidden="true" />
      </m.nav>
    </div>
  );
}
