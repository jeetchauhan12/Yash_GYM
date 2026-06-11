import { Phone, MessageSquare } from "lucide-react";
import { motion } from "motion/react";

export default function FloatingButtons() {
  const whatsappUrl = "https://wa.me/918849227005";
  const instagramUrl = "https://www.instagram.com/yash.kanojiya?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==";

  return (
    <div id="floating-actions" className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {/* Instagram Button */}
      <motion.a
        href={instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.95 }}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white shadow-lg shadow-black/40 hover:shadow-[#ee2a7b]/20 relative group"
        title="Check YK on Instagram"
      >
        <span className="absolute -left-28 bg-[#111111] text-xs font-semibold px-3 py-1.5 rounded-lg border border-white/5 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 -translate-x-2 transition-all duration-300 text-white whitespace-nowrap">
          Instagram @yash
        </span>
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      </motion.a>

      {/* WhatsApp Button */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.95 }}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-black/40 hover:shadow-emerald-500/20 relative group font-sans"
        title="Chat on WhatsApp"
      >
        <span className="absolute -left-36 bg-[#111111] text-xs font-semibold px-3 py-1.5 rounded-lg border border-white/5 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 -translate-x-2 transition-all duration-300 text-white whitespace-nowrap">
          WhatsApp Consultation
        </span>
        <MessageSquare className="h-6 w-6 fill-current text-white" />
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C17B8B] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-[#C17B8B]"></span>
        </span>
      </motion.a>
    </div>
  );
}
