import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote, Award } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const list = [
    {
      id: "t1",
      name: "Rohit Sharma",
      role: "Corporate Executive",
      rating: 5,
      content: "Yash completely changed my idea of fitness coaching. I had been working out for 4 years with no real shape. Under Yash, we tracked macro breakdowns, modified my stance, and I dropped 12kg of belly fat while increasing my physical strength in just 12 weeks. Simply exceptional attention.",
      achievement: "Recomposition Warrior",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300",
    },
    {
      id: "t2",
      name: "Ananya Patel",
      role: "Software Architect",
      rating: 5,
      content: "As someone sitting in front of a keyboard for 10 hours a day, my posture was failing. Yash's focus on joint stabilization, core recruitment, and personalized progressive overload didn't just strip 8kg of body fat—it cured my chronic back strain. Highly recommend his online coaching!",
      achievement: "Core Strength Mastery",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300",
    },
    {
      id: "t3",
      name: "Kabir Mehta",
      role: "Entrepreneur",
      rating: 5,
      content: "Yash is a master of nutrition scheduling and training splits. His direct accountability and WhatsApp consultation meant I kept consistency even while traveling across 3 time zones. My energy levels are at their lifelong peak and I've added serious quality muscle tissue.",
      achievement: "Lean Bulk Success",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300",
    },
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === list.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? list.length - 1 : prev - 1));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 7000); // Auto rotating
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="relative py-24 bg-[#0a0a0a] overflow-hidden">
      {/* Abstract Grid Spotlight */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-[#7993B8]/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-80 h-80 rounded-full bg-[#C17B8B]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center gap-3" id="testimonials-header">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C17B8B] font-mono">
            Client Dividends
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl tracking-tight uppercase">
            HEAR THE <span className="text-gradient">CHAMPIONS</span>
          </h2>
          <div className="h-1 w-20 bg-[#C17B8B] mt-2 rounded-full" />
          <p className="text-neutral-400 font-sans text-sm sm:text-base text-center max-w-xl mt-2 leading-relaxed">
            Real people. Real biomechanical transformation. Real metabolic milestones achieved through Yash's professional instruction.
          </p>
        </div>

        {/* Testimonials Slider Area */}
        <div className="max-w-4xl mx-auto relative px-4 sm:px-12" id="testimonials-carousel-wrapper">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="glass-premium p-8 sm:p-12 rounded-3xl border border-white/5 relative flex flex-col md:flex-row gap-8 items-center bg-[#111111]/95 shadow-xl shadow-black select-none text-left"
            >
              <Quote className="absolute top-8 right-8 h-16 w-16 text-white/[0.02]" />

              {/* Client Photo & badge */}
              <div className="flex-shrink-0 relative group">
                <div className="absolute -inset-1.5 bg-gradient-to-tr from-[#C17B8B] to-[#7993B8] rounded-[2rem] blur-[6px] opacity-20" />
                <div className="relative h-28 w-28 sm:h-36 sm:w-36 rounded-[2rem] overflow-hidden border-2 border-white/15">
                  <img
                    src={list[currentIndex].image}
                    alt={list[currentIndex].name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Overlay badge */}
                  <div className="absolute bottom-1 right-1 h-7 w-7 rounded-lg bg-[#C17B8B]/100 border border-white/10 flex items-center justify-center">
                    <Award className="h-4 w-4 text-black" />
                  </div>
                </div>
              </div>

              {/* Client Content Area */}
              <div className="flex flex-col gap-4 flex-grow">
                {/* Star rating mark */}
                <div className="flex gap-1">
                  {[...Array(list[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="h-4.5 w-4.5 fill-[#C17B8B] text-[#C17B8B]" />
                  ))}
                </div>

                <p className="font-sans text-sm sm:text-base md:text-lg italic text-neutral-300 font-normal leading-relaxed">
                  "{list[currentIndex].content}"
                </p>

                {/* Identity, Role & Highlight Badge */}
                <div className="flex flex-wrap items-center justify-between gap-4 mt-2 border-t border-white/5 pt-4">
                  <div className="flex flex-col">
                    <span className="font-display font-black text-base text-white uppercase tracking-tight">
                      {list[currentIndex].name}
                    </span>
                    <span className="font-sans text-[10px] md:text-xs font-semibold text-neutral-500 uppercase tracking-widest mt-0.5">
                      {list[currentIndex].role}
                    </span>
                  </div>

                  {/* Achievement sticker */}
                  <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-[#7993B8] bg-[#7993B8]/10 px-3 py-1 rounded-full border border-[#7993B8]/30">
                    {list[currentIndex].achievement}
                  </span>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>

          {/* Controls indicators */}
          <div className="flex items-center justify-center gap-4 mt-8" id="testimonials-controls">
            <button
              onClick={handlePrev}
              className="h-10 w-10 rounded-full border border-white/10 bg-white/[0.01] hover:border-[#C17B8B] hover:text-[#C17B8B] hover:bg-white/[0.03] transition-colors flex items-center justify-center cursor-pointer text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-1.5">
              {list.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`h-2 transition-all rounded-full ${
                    currentIndex === i ? "w-6 bg-[#C17B8B]" : "w-2 bg-neutral-700"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={handleNext}
              className="h-10 w-10 rounded-full border border-white/10 bg-white/[0.01] hover:border-[#7993B8] hover:text-[#7993B8] hover:bg-white/[0.03] transition-colors flex items-center justify-center cursor-pointer text-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
