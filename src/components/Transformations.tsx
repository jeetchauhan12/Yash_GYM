import { useState, useRef, useEffect } from "react";
import { ArrowLeftRight, ArrowUpRight, Flame, Trophy, Award } from "lucide-react";
import { motion } from "motion/react";

export default function Transformations() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const whatsappUrl = "https://wa.me/918849227005";

  // Handle slider movement calculations
  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove, { passive: true });
      window.addEventListener("touchend", handleMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging]);

  const beforeImage = "/yash-before.png"; // Yash Kanojiya Before (Red Shirt)
  const afterImage = "/yash-after.png"; // Yash Kanojiya After (Black T-Shirt Gym)

  return (
    <section id="transformations" className="relative py-24 bg-[#050505] overflow-hidden">
      {/* Glow Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#C17B8B]/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center gap-3" id="transformations-header">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C17B8B] font-mono">
            Proven Physical Blueprints
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl tracking-tight uppercase">
            REPRESENTATIVE <span className="text-gradient">TRANSFORMATIONS</span>
          </h2>
          <div className="h-1 w-20 bg-[#7993B8] mt-2 rounded-full" />
          <p className="text-neutral-400 font-sans text-sm sm:text-base text-center max-w-xl mt-2 leading-relaxed">
            Drag the slider to interactively reveal the physical evolution. From normal modern posture to highly dense muscular contractility.
          </p>
        </div>

        {/* Content Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Interactive Slider Showcase */}
          <div className="lg:col-span-7 flex flex-col items-center" id="slider-card-wrapper">
            <div className="text-center mb-4 flex items-center gap-2 text-xs font-bold text-neutral-400 uppercase tracking-widest">
              <span>Before (Red Shirt)</span>
              <ArrowLeftRight className="h-4 w-4 text-[#C17B8B]" />
              <span>After (Elite Athlete 💪)</span>
            </div>

            <div
              ref={containerRef}
              className="relative w-full max-w-xl aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl shadow-black border border-white/5 select-none touch-none cursor-ew-resize"
              onMouseDown={() => setIsDragging(true)}
              onTouchStart={() => setIsDragging(true)}
            >
              {/* After State (Always base layers or overlays) */}
              <div className="absolute inset-0">
                <img
                  src={afterImage}
                  alt="Yash Kanojiya Elite Physique after transformation"
                  className="w-full h-full object-cover object-top"
                />
                
                {/* Labels */}
                <div className="absolute bottom-6 right-6 z-20 px-4 py-2 rounded-lg bg-black/80 border border-[#C17B8B]/40 text-[#C17B8B] text-xs font-black uppercase tracking-widest">
                  AFTER: ATHLETE STATE
                </div>
              </div>

              {/* Before State (Clipped based on sliderPosition) */}
              <div
                className="absolute inset-0 z-10"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
              >
                <img
                  src={beforeImage}
                  alt="Yash Kanojiya casual red shirt before transformation"
                  className="w-full h-full object-cover object-top brightness-90"
                />

                {/* Labels */}
                <div className="absolute bottom-6 left-6 z-20 px-4 py-2 rounded-lg bg-black/85 border border-white/10 text-[#7993B8] text-xs font-black uppercase tracking-widest">
                  BEFORE: RED SHIRT
                </div>
              </div>

              {/* Slider Handle Divider Line */}
              <div
                className="absolute top-0 bottom-0 z-20 w-[2px] bg-gradient-to-b from-[#C17B8B] via-white to-[#7993B8]"
                style={{ left: `${sliderPosition}%` }}
              >
                {/* Visual drag bubble handle */}
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#111111] border-2 border-white/70 shadow-lg flex items-center justify-center slider-handle-glow active:scale-95 transition-transform duration-200">
                  <ArrowLeftRight className="h-4 w-4 text-[#C17B8B]" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Case Details and Success metrics */}
          <div className="lg:col-span-5 flex flex-col text-left gap-6" id="transformation-stats-details">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 w-fit">
              <Award className="h-4 w-4 text-[#C17B8B]" />
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#C17B8B]">
                Elite Performance Metrics
              </span>
            </div>

            <h3 className="font-display font-black text-3xl sm:text-4xl text-white uppercase tracking-tight">
              YASH KANOJIYA'S <br />
              <span className="text-gradient">PERSONAL PATHWAY</span>
            </h3>

            <p className="font-sans text-neutral-400 text-sm sm:text-base leading-relaxed">
              Yash's own physique demonstrates the incredible outcome of strict biomechanical programming combined with custom hormone-balancing nutrition. This level of physical remodeling is available to anyone willing to respect the code.
            </p>

            {/* Metrics cards */}
            <div className="grid grid-cols-2 gap-4 my-2" id="metrics-cards">
              <div className="glass-premium p-4 rounded-xl border border-white/5">
                <span className="text-gradient font-mono text-3xl font-black">-14 kg</span>
                <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mt-1">
                  Subcutaneous Fat Removed
                </p>
              </div>

              <div className="glass-premium p-4 rounded-xl border border-[#C17B8B]/10">
                <span className="text-gradient-rose font-mono text-3xl font-black">+8 kg</span>
                <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mt-1">
                  Dry Muscular Adhesion
                </p>
              </div>

              <div className="glass-premium p-4 rounded-xl border border-white/5">
                <span className="text-white font-mono text-3xl font-black">12%</span>
                <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mt-1">
                  Final Body Fat Index
                </p>
              </div>

              <div className="glass-premium p-4 rounded-xl border border-white/5">
                <span className="text-white font-mono text-3xl font-black">16 Weeks</span>
                <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mt-1">
                  Active Timeline Duration
                </p>
              </div>
            </div>

            <p className="text-xs text-neutral-500 italic mt-1 leading-normal">
              *Individual results vary based on starting insulin susceptibility, skeletal leverage points, and client consistency.
            </p>

            {/* CTA action redirect block */}
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center gap-3 px-8 py-4 mt-4 w-full sm:w-fit rounded-xl bg-gradient-to-tr from-[#C17B8B] to-[#7993B8] text-white font-display font-black text-sm uppercase tracking-wider hover:shadow-[0_0_25px_rgba(193,123,139,0.3)] transition-all duration-300"
            >
              Start Your Fitness Journey
              <ArrowUpRight className="h-5 w-5" />
            </motion.a>
          </div>

        </div>

      </div>
    </section>
  );
}
