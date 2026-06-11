import { ArrowUpRight, ShieldCheck, Flame, Users, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

// Helper for counting animation
function CountUp({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000; // ms
    const increment = Math.ceil(end / (duration / 16)); // ~60fps
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end]);

  return (
    <span className="font-mono font-black text-3xl md:text-4xl tracking-tight text-white">
      {count}
      {suffix}
    </span>
  );
}

export default function Hero() {
  const redirectUrl = "https://wa.me/918849227005";

  // Beautiful background glows and athletic grid pattern
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#050505]"
    >
      {/* Absolute Decorative Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#111111_1px,transparent_1px),linear-gradient(to_bottom,#111111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] opacity-30" />
      
      {/* Decorative Radial Spotlight Glows */}
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-[#C17B8B]/10 blur-[130px] animate-pulse-slow" />
      <div className="absolute top-1/2 right-10 w-96 h-96 rounded-full bg-[#7993B8]/10 blur-[150px] animate-pulse-slow" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column: Hero Text Content */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left" id="hero-left-content">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C17B8B]/5 border border-[#C17B8B]/30 backdrop-blur-sm"
          >
            <span className="h-2 w-2 rounded-full bg-[#19c18b] animate-ping" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C17B8B]">
              Yash Kanojiya • International Coaching Experience
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col gap-3"
          >
            <h1 className="font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-[0.9] uppercase">
              BUILD THE BODY <br />
              <span className="text-gradient">YOU DESERVE</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-neutral-400 font-sans text-base sm:text-lg md:text-xl font-normal leading-relaxed max-w-2xl"
          >
            Elite Personal Training & Coaching designed to build raw muscle, incinerate fat, master strength indicators, and cultivate high-performance discipline for the modern athlete.
          </motion.p>

          {/* Action Call to Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 w-full sm:w-auto mt-2"
          >
            <a
              href={redirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-[#C17B8B] text-black font-display font-black text-sm uppercase tracking-wider hover:bg-white hover:shadow-[0_0_25px_rgba(193,123,139,0.3)] transition-all duration-300"
            >
              Book Consultation
              <ArrowUpRight className="h-5 w-5 stroke-[2.5]" />
            </a>
            
            <a
              href={redirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial flex items-center justify-center gap-3 px-8 py-4 rounded-xl border border-white/10 bg-white/[0.02] text-white font-display font-black text-sm uppercase tracking-wider backdrop-blur-sm hover:border-[#7993B8] hover:bg-[#7993B8]/10 hover:shadow-[0_0_25px_rgba(121,147,184,0.15)] transition-all duration-300"
            >
              Start Transformation
              <Flame className="h-5 w-5 text-[#7993B8]" />
            </a>
          </motion.div>

          {/* Statistics Block */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 w-full pt-8 mt-4 border-t border-white/5"
            id="hero-stats"
          >
            <div className="flex flex-col items-start gap-1">
              <CountUp end={100} suffix="+" />
              <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-[#B8B8B8]">
                Happy Clients
              </span>
            </div>
            
            <div className="flex flex-col items-start gap-1">
              <CountUp end={5} suffix="+" />
              <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-[#B8B8B8]">
                Years Experience
              </span>
            </div>

            <div className="flex flex-col items-start gap-1">
              <CountUp end={1000} suffix="+" />
              <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-[#B8B8B8]">
                Sessions Done
              </span>
            </div>

            <div className="flex flex-col items-start gap-1">
              <span className="font-mono font-black text-3xl md:text-4xl tracking-tight text-white">
                24/7
              </span>
              <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-[#B8B8B8]">
                VIP Support
              </span>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Premium Interactive Photo Representation */}
        <div className="lg:col-span-5 relative flex justify-center items-center" id="hero-right-visual">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative w-full max-w-sm md:max-w-md aspect-[3/4] rounded-3xl overflow-hidden group shadow-2xl shadow-black"
          >
            {/* Outer Gold Glow Ring */}
            <div className="absolute inset-0 border border-white/10 rounded-3xl z-10 pointer-events-none transition-colors duration-500 group-hover:border-[#C17B8B]/40" />
            
            {/* Background Radial Glow */}
            <div className="absolute -inset-1 bg-gradient-to-tr from-[#C17B8B] to-[#7993B8] rounded-3xl blur-[12px] opacity-20 group-hover:opacity-35 transition-opacity duration-500" />
            
            {/* The Image Itself - Yash Kanojiya Black T-Shirt Gym Photo */}
            <div className="absolute inset-0 bg-neutral-900 overflow-hidden rounded-3xl">
              <img
                src="/yash-after.png"
                alt="Trainer Yash Kanojiya in the gym"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              
              {/* Premium Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
            </div>

            {/* Float Badge 1: Elite Status */}
            <div className="absolute top-6 right-6 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111111]/85 border border-[#C17B8B]/40 backdrop-blur-md">
              <ShieldCheck className="h-4 w-4 text-[#C17B8B]" />
              <span className="font-display font-medium text-[10px] tracking-widest uppercase text-white">
                ELITE COACH
              </span>
            </div>

            {/* Float Badge 2: Daily Streak */}
            <div className="absolute bottom-6 left-6 right-6 z-20 p-4 rounded-xl bg-[#111111]/90 border border-white/5 backdrop-blur-md flex items-center gap-4">
              <div className="h-10 w-10 rounded-lg bg-[#C17B8B]/10 flex items-center justify-center border border-[#C17B8B]/30 shrink-0">
                <Users className="h-5 w-5 text-[#C17B8B]" />
              </div>
              <div className="flex flex-col text-left">
                <span className="font-display font-bold text-sm text-white">Yash Kanojiya</span>
                <span className="font-sans text-[10px] font-semibold text-neutral-400 uppercase tracking-widest leading-none mt-1">
                  Founder, YK Fitness
                </span>
              </div>
              <div className="ml-auto">
                <Sparkles className="h-5 w-5 text-[#7993B8] animate-pulse-slow" />
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
