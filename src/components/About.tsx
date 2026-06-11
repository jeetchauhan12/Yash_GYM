import { Dumbbell, Flame, Trophy, Layers, Target, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

export default function About() {
  const specializations = [
    {
      title: "Strength Training",
      description: "Progressive overload programming engineered to spike muscle recruitment, force production, and core stability.",
      icon: <Dumbbell className="h-6 w-6 text-[#C17B8B]" />,
      color: "border-[#C17B8B]/20",
    },
    {
      title: "Muscle Building",
      description: "Hypertrophy-focused training designed around biomechanical optimization, optimal split routines, and mind-muscle sync.",
      icon: <Trophy className="h-6 w-6 text-[#7993B8]" />,
      color: "border-[#7993B8]/20",
    },
    {
      title: "Weight Loss",
      description: "Metabolic conditioning integrated with strict custom caloric deficits to maximize fat excretion while preservation of active tissue.",
      icon: <Flame className="h-6 w-6 text-[#C17B8B]" />,
      color: "border-[#C17B8B]/20",
    },
    {
      title: "Body Recomposition",
      description: "The ultimate dual transformation: simultaneous fat reduction and dry contractile muscle tissue gain for a shredded canvas.",
      icon: <Layers className="h-6 w-6 text-[#7993B8]" />,
      color: "border-[#7993B8]/20",
    },
  ];

  return (
    <section id="about" className="relative py-24 bg-[#0a0a0a] overflow-hidden">
      {/* Glow overlays */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-[#C17B8B]/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-[#7993B8]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center md:text-left mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6" id="about-header">
          <div className="flex flex-col gap-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C17B8B] font-mono">
              The Mind Behind YK FITNESS
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl tracking-tight uppercase">
              Meet Your <span className="text-gradient hover:animate-pulse">Coach</span>
            </h2>
          </div>
          <p className="text-neutral-400 font-sans text-base max-w-md text-left leading-relaxed">
            Uncompromising discipline. Result-obsessed training methodology. Translating science into elite physical results.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Coach Narrative Story */}
          <div className="lg:col-span-6 flex flex-col gap-6 text-left" id="about-coach-story">
            <motion.h3 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-white uppercase"
            >
              YASH KANOJIYA
            </motion.h3>

            <p className="text-neutral-300 font-sans leading-relaxed text-sm sm:text-base">
              My journey into elite fitness didn't begin with a gift; it began with a demand for <span className="text-[#C17B8B] font-semibold">discipline</span>. I founded YK FITNESS to deliver a premium alternative to traditional, cookie-cutter gym practices. I believe fitness is a scientific process requiring exact physical formulation, persistent biomechanical coaching, and an unbreakable mindset.
            </p>

            <p className="text-neutral-400 font-sans leading-relaxed text-sm sm:text-base">
              Over the last 5+ years, I have successfully transformed over 100+ high-profile and amateur athletes into the strongest, most resilient versions of themselves. My coaching philosophy relies on deep personalization: no two bodies react identically, and no generic PDF can unlock your ultimate genetic limits.
            </p>

            <div className="flex flex-col gap-4 mt-2">
              <div className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-full bg-[#C17B8B]/10 flex items-center justify-center border border-[#C17B8B]/30 mt-0.5 shrink-0">
                  <Target className="h-3.5 w-3.5 text-[#C17B8B]" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-white">Mindset Transformation First</h4>
                  <p className="text-xs text-neutral-400 mt-1 leading-normal">
                    We install permanent self-governing habits before weights are lifted.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-full bg-[#7993B8]/10 flex items-center justify-center border border-[#7993B8]/30 mt-0.5 shrink-0">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#7993B8]" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-white">Biomechanical Optimization</h4>
                  <p className="text-xs text-neutral-400 mt-1 leading-normal">
                    Lifting safely and targeting structural pathways for maximal joint preservation and force.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Training Disciplines Cards Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4" id="about-discipline-grid">
            {specializations.map((spec, index) => (
              <motion.div
                key={spec.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`glass-premium p-6 rounded-2xl border ${spec.color} flex flex-col gap-4 text-left group`}
              >
                <div className="h-12 w-12 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {spec.icon}
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-display font-extrabold text-lg text-white group-hover:text-[#C17B8B] transition-colors duration-300 uppercase tracking-tight">
                    {spec.title}
                  </h3>
                  <p className="font-sans text-xs text-neutral-400 leading-relaxed font-normal">
                    {spec.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
