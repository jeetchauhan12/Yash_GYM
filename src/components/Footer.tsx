import { Instagram, MessageSquare, ChevronRight } from "lucide-react";
import { motion } from "motion/react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = "https://wa.me/918849227005";
  const instagramUrl = "https://www.instagram.com/yash.kanojiya?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==";

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const quickLinks = [
    { label: "Home", target: "home" },
    { label: "About Coach", target: "about" },
    { label: "Elite Programs", target: "programs" },
    { label: "Transformations", target: "transformations" },
    { label: "Testimonials", target: "testimonials" },
    { label: "Inquire Now", target: "contact" },
  ];

  return (
    <footer id="footer" className="relative bg-[#050505] border-t border-white/5 pt-16 pb-8 overflow-hidden">
      {/* Small glow dots */}
      <div className="absolute bottom-0 left-12 w-64 h-64 rounded-full bg-[#C17B8B]/3 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col gap-12 text-left">
        
        {/* Top footer row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start justify-between" id="footer-top-grid">
          
          {/* Logo & Vibe */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#C17B8B] text-black font-display font-black text-base tracking-tighter">
                YK
              </div>
              <span className="font-display font-black text-lg tracking-wider text-white">
                FITNESS
              </span>
            </div>

            <p className="font-sans text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-sm">
              Premium physical remodeling and executive metabolic formulation designed by Yash Kanojiya. We build the physical and mental stamina you deserve.
            </p>

            {/* Social channels */}
            <div className="flex items-center gap-3 mt-2">
              <motion.a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3, scale: 1.05 }}
                className="h-10 w-10 rounded-xl bg-[#111111] border border-white/5 flex items-center justify-center hover:border-[#ee2a7b] hover:bg-[#ee2a7b]/5 transition-all text-white"
                title="YK Fitness Instagram"
              >
                <Instagram className="h-4.5 w-4.5" />
              </motion.a>

              <motion.a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3, scale: 1.05 }}
                className="h-10 w-10 rounded-xl bg-[#111111] border border-white/5 flex items-center justify-center hover:border-emerald-500 hover:bg-emerald-500/5 transition-all text-white"
                title="Consultation WhatsApp Chat"
              >
                <MessageSquare className="h-4.5 w-4.5 fill-current" />
              </motion.a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-[#C17B8B]">
              Quick Links
            </h4>
            
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.target}>
                  <button
                    onClick={() => scrollToSection(link.target)}
                    className="flex items-center gap-1.5 font-sans text-xs sm:text-sm text-neutral-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-3 w-3 text-[#7993B8]" />
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Coaching Standards statement box */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-[#C17B8B]">
              COACHING HOURS
            </h4>
            
            <div className="flex flex-col gap-2 font-mono text-xs text-neutral-400">
              <div className="flex justify-between border-b border-white/[0.04] pb-1.5">
                <span>Weekdays:</span>
                <span className="text-white">06:00 - 22:00</span>
              </div>
              <div className="flex justify-between border-b border-white/[0.04] pb-1.5">
                <span>Saturdays:</span>
                <span className="text-white">07:00 - 20:00</span>
              </div>
              <div className="flex justify-between">
                <span>Sundays:</span>
                <span className="text-[#C17B8B]">VIP Pre-Booked</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom footer row / Copyright */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-t border-white/5 pt-8" id="footer-copyright-block">
          <span className="font-sans text-xs text-neutral-500">
            © {currentYear} YK FITNESS • Yash Kanojiya. All Rights Reserved.
          </span>
          
          <div className="flex items-center gap-6 font-mono text-[10px] text-neutral-600 uppercase tracking-wider">
            <span>DESIGNED BY WORLD-CLASS STANDARDS</span>
            <span>•</span>
            <span>PRODUCTION READY</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
