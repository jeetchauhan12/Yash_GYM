import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const menuItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "programs", label: "Programs" },
    { id: "transformations", label: "Transformations" },
    { id: "testimonials", label: "Testimonials" },
    { id: "contact", label: "Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);

    // Track active section on scroll
    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -50% 0px", // Focus on mid-screen triggers
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    menuItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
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

  const contactWhatsapp = "https://wa.me/918849227005";

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled
          ? "bg-[#050505]/75 backdrop-blur-md border-b border-white/5 py-4 shadow-lg shadow-black/80"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div
          onClick={() => scrollToSection("home")}
          className="cursor-pointer flex items-center gap-2 group"
          id="logo-brand"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#C17B8B] text-[#050505] font-display font-extrabold text-lg tracking-tighter group-hover:bg-white transition-colors duration-300">
            YK
          </div>
          <span className="font-display font-black text-xl tracking-wider text-white group-hover:text-[#C17B8B] transition-colors duration-300">
            FITNESS
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8" id="desktop-menu">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="relative text-sm font-medium tracking-wide uppercase cursor-pointer"
            >
              <span
                className={`transition-colors duration-300 ${
                  activeSection === item.id ? "text-[#C17B8B]" : "text-neutral-400 hover:text-white"
                }`}
              >
                {item.label}
              </span>
              {activeSection === item.id && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute -bottom-1.5 left-0 right-0 h-[2px] bg-[#C17B8B]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Action Button */}
        <div className="hidden md:flex items-center" id="desktop-cta">
          <motion.a
            href={contactWhatsapp}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#C17B8B] text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#C17B8B] hover:text-[#050505] transition-all duration-300"
          >
            Elite Consult
            <ArrowUpRight className="h-4 w-4" />
          </motion.a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-white p-2"
          id="mobile-menu-trigger"
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0a0a0a] border-b border-white/5"
            id="mobile-menu-drawer"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-left text-base font-semibold uppercase tracking-widest py-1.5 border-b border-white/5 ${
                    activeSection === item.id ? "text-[#C17B8B]" : "text-neutral-400 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <a
                href={contactWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3.5 mt-2 rounded-xl bg-[#C17B8B] text-[#050505] font-bold text-center text-sm uppercase tracking-wider hover:bg-white transition-colors duration-300"
              >
                Book Elite Session
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
