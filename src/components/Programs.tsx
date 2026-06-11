import { Dumbbell, Laptop, Flame, Activity, ChevronRight, Apple, Zap, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

export default function Programs() {
  const whatsappUrl = "https://wa.me/918849227005";

  const programList = [
    {
      id: "pt",
      title: "Personal Training",
      tagline: "1-on-1 Elite Offline Care",
      description: "Direct elite physical guidance with Yash Kanojiya. High-density sessions targeting posture, safe lifting kinematics, and maximum output levels.",
      icon: <Dumbbell className="h-6 w-6 text-[#C17B8B]" />,
      benefits: ["Custom Gym Programming", "Form Assessment & Spotting", "Biomechanical Review", "In-Person Accountability"],
      highlight: true,
    },
    {
      id: "online",
      title: "Online Coaching",
      tagline: "Global Digital Transformation",
      description: "Unparalleled hybrid remote coaching structured around advanced digital tracking, video form diagnostics, and remote nutritional integration.",
      icon: <Laptop className="h-6 w-6 text-[#7993B8]" />,
      benefits: ["App-Based Workouts", "Weekly Digital Audits", "Daily Progress Check-ins", "Video Form Feedback"],
    },
    {
      id: "fatloss",
      title: "Fat Loss Program",
      tagline: "High-Efficiency Metabolic Slicing",
      description: "A calculated, results-oriented program to strip off subcutaneous body fat while stimulating high-performance muscular preservation.",
      icon: <Flame className="h-6 w-6 text-[#C17B8B]" />,
      benefits: ["Thermogenic Training Splitted", "Cardiovascular Scheduling", "Calorie Deficiency Mapping", "Belly Fat Targeting Protocols"],
    },
    {
      id: "musclegain",
      title: "Muscle Gain Program",
      tagline: "Hypertrophy-Driven Formulation",
      description: "Designed for hardgainers and experienced lifters aiming to pack on high-density myofibrillar hypertrophy and pure physical volume.",
      icon: <Activity className="h-6 w-6 text-[#7993B8]" />,
      benefits: ["Mechanical Tension Drills", "Strategic Splitting Schedules", "Nutrient Timing Blueprints", "Dry Tissue Accretion"],
    },
    {
      id: "strength",
      title: "Strength Development",
      tagline: "Power & Neurological Cohesion",
      description: "Unlock absolute muscular potential and CNS synchronization. Gain real power outputs focusing on Squat, Bench, and Deadlift mastery.",
      icon: <Zap className="h-6 w-6 text-[#C17B8B]" />,
      benefits: ["Powerlifting Adaptations", "CNS Recovery Protocols", "1RM Progress Tracking", "Neuromuscular Recruits"],
    },
    {
      id: "nutrition",
      title: "Nutrition Guidance",
      tagline: "Precision Biochemical Fueling",
      description: "Strict nutritional planning prioritizing proper macro/micronutrient formulation, energetic balancing, and cognitive clarity.",
      icon: <Apple className="h-6 w-6 text-[#7993B8]" />,
      benefits: ["Custom Macro Calculations", "Gut Health & Digestion", "Supplementation Protocols", "Easy Sustainable Meal Plans"],
    },
  ];

  return (
    <section id="programs" className="relative py-24 bg-[#050505] overflow-hidden">
      {/* Background spotlights */}
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#C17B8B]/5 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-[#7993B8]/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center gap-3" id="programs-header">
          <span className="text-xs font-bold uppercase tracking-widest text-[#7993B8] font-mono">
            Sculpted Offerings
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl tracking-tight uppercase">
            Elite <span className="text-gradient">Programs</span>
          </h2>
          <div className="h-1 w-20 bg-[#C17B8B] mt-2 rounded-full" />
          <p className="text-neutral-400 font-sans text-sm sm:text-base text-center max-w-xl mt-2 leading-relaxed">
            Every fitness protocol is individually assembled to address your precise hormonal profile, athletic history, and concrete physique target.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="programs-list-grid">
          {programList.map((prg, index) => (
            <motion.div
              key={prg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`glass-premium p-8 rounded-2xl border transition-all duration-300 relative group flex flex-col justify-between ${
                prg.highlight 
                  ? "border-[#C17B8B]/40 shadow-xl shadow-[#C17B8B]/5 bg-[#111111]/85" 
                  : "border-white/5 hover:border-white/10"
              }`}
            >
              {/* Highlight background shine */}
              {prg.highlight && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#C17B8B] to-transparent" />
              )}

              {/* Icon & Title */}
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="h-12 w-12 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300 group-hover:bg-[#C17B8B]/5">
                    {prg.icon}
                  </div>
                  {prg.highlight && (
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#C17B8B] bg-[#C17B8B]/10 px-2.5 py-1 rounded-md border border-[#C17B8B]/30 mb-auto">
                      Best Seller
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1 mb-4">
                  <h3 className="font-display font-black text-xl text-white uppercase group-hover:text-[#C17B8B] transition-colors duration-300 tracking-tight">
                    {prg.title}
                  </h3>
                  <span className="font-sans text-[10px] font-bold text-[#7993B8] tracking-widest uppercase leading-none">
                    {prg.tagline}
                  </span>
                </div>

                <p className="font-sans text-xs sm:text-sm text-neutral-400 font-normal leading-relaxed mb-6 border-b border-white/5 pb-6">
                  {prg.description}
                </p>

                {/* Benefits / Features */}
                <ul className="flex flex-col gap-2.5 mb-8 text-left">
                  {prg.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-2 font-sans text-xs text-neutral-300">
                      <ChevronRight className="h-3.5 w-3.5 text-[#C17B8B] shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Call to action */}
              <motion.a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 ${
                  prg.highlight
                    ? "bg-[#C17B8B] text-black hover:bg-white hover:text-black hover:shadow-[0_0_20px_rgba(193,123,139,0.35)]"
                    : "bg-white/[0.02] border border-white/10 text-white hover:border-[#7993B8] hover:bg-[#7993B8]/10"
                }`}
              >
                Join Now
                <ArrowUpRight className="h-4 w-4" />
              </motion.a>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
