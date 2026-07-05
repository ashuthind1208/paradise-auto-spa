import { FiPhone, FiNavigation, FiTag } from "react-icons/fi";

export function StickyMobileCTA() {
  return (
    <div className="fixed bottom-4 inset-x-4 z-40 md:hidden grid grid-cols-3 gap-2">
      <a
        href="tel:+15594675555"
        className="inline-flex items-center justify-center gap-1 rounded-full bg-navy text-white px-3 py-3 font-semibold text-sm shadow-[var(--shadow-glow)]"
      >
        <FiPhone /> Call
      </a>
      <a
        href="#pricing"
        className="inline-flex items-center justify-center gap-1 rounded-full bg-aqua text-navy px-3 py-3 font-semibold text-sm shadow-[var(--shadow-soft)]"
      >
        <FiTag /> Pricing
      </a>
      <a
        href="https://www.google.com/maps/dir/?api=1&destination=300+S+J+St,+Tulare,+CA"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-1 rounded-full glass border border-white/70 text-navy px-3 py-3 font-semibold text-sm shadow-[var(--shadow-soft)]"
      >
        <FiNavigation /> Go
      </a>
    </div>
  );
}
