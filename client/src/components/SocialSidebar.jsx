import { m } from 'framer-motion';
import SocialIcons from './SocialIcons';

// Social icons fixed to the left edge, vertically centred, staying in place while the page scrolls.
// Only on screens 1360px and wider: below that the page text reaches the left edge and the icons
// would cover it (phones and small laptops use the footer icons instead).
// `hidden`: fades out while the project popup is open, since both sit on the left. `invisible` also
// takes the links out of keyboard focus; CSS applies it only after the fade has finished.
export default function SocialSidebar({ hidden = false }) {
  return (
    <div className={`pointer-events-none fixed inset-y-0 left-4 z-40 hidden items-center transition-[opacity,visibility] duration-300 min-[1360px]:flex ${hidden ? 'invisible opacity-0' : 'visible opacity-100'}`}>
      <m.nav aria-label="Worklancer on social media"
        initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto flex flex-col items-center gap-3">
        <span className="h-14 w-px bg-gradient-to-b from-transparent to-white/25" aria-hidden="true" />
        <SocialIcons vertical />
        <span className="h-14 w-px bg-gradient-to-t from-transparent to-white/25" aria-hidden="true" />
      </m.nav>
    </div>
  );
}
