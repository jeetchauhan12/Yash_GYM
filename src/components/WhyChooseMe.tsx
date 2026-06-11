import { Eye, Scroll, Apple, TrendingUp, Calendar, Compass } from "lucide-react";
import { motion } from "motion/react";

export default function WhyChooseMe() {
  const cards = [
    {
      id: "attn",
      title: "Personal Attention",
      description: "Direct access to Yash Kanojiya. You do not get passed off to sub-coaches. Strict limits on client roster size ensure 24/7 dedicated attention.",
      icon: <Eye className="h-6 w-6 text-[#C17B8B]" />,
      stat: "01",
    },
    {
      id: "plans",
      title: "Customized Plans",
      description: "Hyper-personalized protocols formulated around your mechanical capabilities, daily stress levels, and precise glycogen tolerances.",
      icon: <Scroll className="h-6 w-6 text-[#7993B8]" />,
      stat: "02",
    },
    {
      id: "nutrition",
      title: "Nutrition Guidance",
      description: "Comprehensive macro/micronutrient targeting designed to power intense glycogen-depleting sessions without creating cognitive fatigue.",
      icon: <Apple className="h-6 w-6 text-[#C17B8B]" />,
      stat: "03",
    },
    {
      id: "result",
      title: "Result-Oriented Training",
      description: "No time wasting or vanity lifting. Every single set and repetition serves a measurable, scientific performance-tracking milestone.",
      icon: <Compass className="h-6 w-6 text-[#7993B8]" />,
      stat: "04",
    },
    {
      id: "progress",
      title: "Progress Tracking",
      description: "High-resolution weekly bio-metric calculations, circumference measuring, and strength metric indices to adapt programs in real-time.",
      icon: <TrendingUp className="h-6 w-6 text-[#C17B8B]" />,
      stat: "05",
    },
    {
      id: "flexible",
      title: "Flexible Scheduling",
      description: "VIP session scheduling tailored seamlessly around business leaders, executive timetables, and fluid timezone constraints.",
      icon: <Calendar className="h-6 w-6 text-[#7993B8]" />,
      stat: "06",
    },
  ];

  return (
    <section id="why-choose-me" className="relative py-24 bg-[#0a0a0a] overflow-hidden">
      {/* Visual accents */}
      <div className="absolute top-1/2 left-10 w-96 h-96 rounded-full bg-[#7993B8]/5 blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-[#C17B8B]/5 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16" id="why-choose-header">
          <div className="lg:col-span-7 flex flex-col items-start gap-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C17B8B] font-mono">
              Uncompromising Standards
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl tracking-tight uppercase text-left">
              WHY <span className="text-gradient">CHOOSE ME</span>
            </h2>
          </div>
          <div className="lg:col-span-5 text-left">
            <p className="text-neutral-400 font-sans text-sm sm:text-base leading-relaxed">
              We do not rely on guesses or workout trends. YK FITNESS provides a data-validated, physical blueprint designed exclusively for rapid, sustainable biological adaptation.
            </p>
          </div>
        </div>

        {/* Features Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="why-choose-grid">
          {cards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="glass-premium p-8 rounded-2xl border border-white/5 hover:border-[#C17B8B]/20 transition-all duration-300 relative group text-left flex flex-col justify-between min-h-[220px]"
            >
              {/* Card Stat Number */}
              <span className="absolute top-6 right-8 font-mono font-black text-3xl text-white/[0.03] group-hover:text-[#C17B8B]/10 transition-colors duration-300 pointer-events-none">
                {card.stat}
              </span>

              {/* Icon & Details */}
              <div>
                <div className="h-12 w-12 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-center mb-6 group-hover:bg-[#C17B8B]/5 group-hover:scale-105 transition-transform duration-300">
                  {card.icon}
                </div>
                <h3 className="font-display font-bold text-lg text-white mb-3 uppercase tracking-tight group-hover:text-[#C17B8B] transition-colors duration-300">
                  {card.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-neutral-400 leading-relaxed font-normal">
                  {card.description}
                </p>
              </div>

              {/* Small accent glow block */}
              <div className="h-[2px] w-0 bg-[#C17B8B]/40 group-hover:w-12 transition-all duration-300 mt-6 rounded-full" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
