import { FiPhone, FiNavigation } from "react-icons/fi";

export function StickyMobileCTA() {
  return (
    <div className="fixed bottom-4 inset-x-4 z-40 md:hidden flex gap-3">
      <a
        href="tel:+15594675555"
        className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-navy text-white px-5 py-3.5 font-semibold shadow-[var(--shadow-glow)]"
      >
        <FiPhone /> Call
      </a>
      <a
        href="https://www.google.com/maps/dir/?api=1&destination=300+S+J+St,+Tulare,+CA"
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 inline-flex items-center justify-center gap-2 rounded-full glass border border-white/70 text-navy px-5 py-3.5 font-semibold shadow-[var(--shadow-soft)]"
      >
        <FiNavigation /> Directions
      </a>
    </div>
  );
}
