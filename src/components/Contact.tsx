import { Phone, MessageSquare, Mail, MapPin, ArrowRight, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { useState, FormEvent } from "react";

export default function Contact() {
  const whatsappUrl = "https://wa.me/918849227005";
  const telUrl = "tel:+918849227005";

  // State for message form
  const [formState, setFormState] = useState({ name: "", goal: "fatloss", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    // Construct WhatsApp message based on form
    const textMsg = encodeURIComponent(
      `Hi Yash! I'm ${formState.name}.\nMy fitness goal is: ${formState.goal.toUpperCase()}.\nMessage: ${formState.message}`
    );
    const customWaUrl = `https://wa.me/918849227005?text=${textMsg}`;
    
    setSubmitted(true);
    // Open customized WhatsApp message in new tab! Real integration!
    setTimeout(() => {
      window.open(customWaUrl, "_blank");
      setSubmitted(false);
    }, 1000);
  };

  return (
    <section id="contact" className="relative py-24 bg-[#0a0a0a] overflow-hidden">
      {/* Dynamic Background Spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-[#C17B8B]/5 to-[#7993B8]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Contact Grid Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="contact-wrapper">
          
          {/* Left Side: Call to action content */}
          <div className="lg:col-span-5 flex flex-col justify-between text-left" id="contact-left-details">
            <div className="flex flex-col gap-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C17B8B] font-mono">
                Initiate Remodeling
              </span>
              <h2 className="font-display font-black text-5xl sm:text-6xl md:text-7xl text-white uppercase tracking-tight leading-[0.95]">
                READY TO <br />
                <span className="text-gradient">TRANSFORM?</span>
              </h2>

              <p className="font-sans text-neutral-400 text-sm sm:text-base leading-relaxed">
                Do not postpone your genetic evolution. Select your primary communication channel below or submit your metabolic parameters in the direct inquiry form.
              </p>

              {/* Direct Touch Triggers info cards */}
              <div className="flex flex-col gap-4 mt-4" id="direct-touch-channels">
                <div className="p-4 rounded-xl bg-[#111111] border border-white/5 flex items-center gap-4 hover:border-white/10 transition-colors">
                  <div className="h-10 w-10 rounded-lg bg-[#C17B8B]/10 flex items-center justify-center">
                    <Mail className="h-5 w-5 text-[#C17B8B]" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xs text-neutral-400 uppercase tracking-widest">Email</h4>
                    <p className="font-mono text-sm text-white mt-0.5">coachyash@ykfitness.com</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#111111] border border-white/5 flex items-center gap-4 hover:border-white/10 transition-colors">
                  <div className="h-10 w-10 rounded-lg bg-[#7993B8]/10 flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-[#7993B8]" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xs text-neutral-400 uppercase tracking-widest">Coaching Location</h4>
                    <p className="font-sans text-sm text-white mt-0.5">Elite Wellness Studio</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Instant Action Buttons */}
            <div className="grid grid-cols-2 gap-4 mt-12" id="direct-action-buttons">
              <motion.a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center gap-2 py-4 rounded-xl bg-emerald-500 font-display font-black text-xs uppercase tracking-wider text-white shadow-lg hover:shadow-emerald-500/10 transition-all cursor-pointer"
              >
                <MessageSquare className="h-4.5 w-4.5 fill-current" />
                WhatsApp Me
              </motion.a>

              <motion.a
                href={telUrl}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center gap-2 py-4 rounded-xl border border-[#C17B8B] bg-[#C17B8B]/10 font-display font-black text-xs uppercase tracking-wider text-white hover:bg-[#C17B8B] hover:text-black transition-all cursor-pointer"
              >
                <Phone className="h-4.5 w-4.5" />
                Call Me
              </motion.a>
            </div>
          </div>

          {/* Right Side: High-End Contact Form */}
          <div className="lg:col-span-7" id="contact-form-sidebar">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-premium p-8 sm:p-10 rounded-3xl border border-white/5 relative h-full flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display font-bold text-xl text-white uppercase tracking-tight mb-2">
                  Direct Formulation Request
                </h3>
                <p className="text-xs text-[#B8B8B8] leading-relaxed mb-6 font-sans">
                  Complete this form to craft a personalized agenda. Submission automatically initiates a custom WhatsApp workspace link.
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-left">
                  {/* Name Input */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest font-mono">
                      Your Name
                    </label>
                    <input
                      required
                      type="text"
                      className="px-4 py-3.5 rounded-xl bg-[#111111]/80 border border-white/5 focus:border-[#C17B8B] text-white focus:outline-none transition-all font-sans text-sm"
                      placeholder="e.g. John Doe"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    />
                  </div>

                  {/* Goal Dropdown */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest font-mono">
                      Transformation Purpose
                    </label>
                    <select
                      className="px-4 py-3.5 rounded-xl bg-[#111111]/80 border border-white/5 focus:border-[#C17B8B] text-white focus:outline-none transition-all font-sans text-sm appearance-none select-glow"
                      value={formState.goal}
                      onChange={(e) => setFormState({ ...formState, goal: e.target.value })}
                    >
                      <option value="fatloss">Fat Loss Program</option>
                      <option value="musclegain">Muscle Gain Program</option>
                      <option value="strength">Strength Development</option>
                      <option value="online">Online Coaching</option>
                    </select>
                  </div>

                  {/* Custom Message */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest font-mono">
                      Physical History & Messages
                    </label>
                    <textarea
                      required
                      rows={4}
                      className="px-4 py-3.5 rounded-xl bg-[#111111]/80 border border-white/5 focus:border-[#C17B8B] text-white focus:outline-none transition-all font-sans text-sm resize-none"
                      placeholder="e.g. I am seeking to reduce belly fat and build lean muscle, I have 1 year of training experience..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    />
                  </div>

                  {/* Submission Action Button */}
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center justify-center gap-2 py-4 mt-2 rounded-xl bg-[#C17B8B] hover:bg-white text-black font-display font-black text-sm uppercase tracking-wider transition-colors cursor-pointer w-full"
                  >
                    {submitted ? "Redirecting to WhatsApp..." : "Send formulation inquiry"}
                    <ArrowRight className="h-4.5 w-4.5" />
                  </motion.button>
                </form>
              </div>

              {/* Secure note */}
              <div className="flex items-center gap-2 mt-6 justify-center">
                <ShieldCheck className="h-4.5 w-4.5 text-[#7993B8]" />
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#B8B8B8]">
                  Fully Encrypted • Directly Connected to Yash Kanojiya
                </span>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
