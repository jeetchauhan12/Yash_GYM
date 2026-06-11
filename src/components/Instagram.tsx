import { Heart, MessageCircle, Instagram as InstaIcon, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

export default function Instagram() {
  const instagramUrl =
    "https://www.instagram.com/yash.kanojiya?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==";

  // Modern relevant Unsplash images to represent Yash's athletic feed
  const instaPosts = [
    {
      id: "p1",
      img: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=400",
      hearts: "1,248",
      comments: "84",
    },
    {
      id: "p2",
      img: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=400",
      hearts: "985",
      comments: "52",
    },
    {
      id: "p3",
      img: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=400",
      hearts: "2,041",
      comments: "148",
    },
    {
      id: "p4",
      img: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=400",
      hearts: "1,540",
      comments: "91",
    },
  ];

  return (
    <section id="instagram" className="relative py-24 bg-[#050505] overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#ee2a7b]/3 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title Follow My Fitness Journey */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16" id="insta-heading-block">
          <div className="flex flex-col items-start gap-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C17B8B] font-mono flex items-center gap-2">
              <InstaIcon className="h-4.5 w-4.5 text-[#ee2a7b]" />
              Instagram Connection
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl tracking-tight uppercase text-left">
              FOLLOW MY <span className="text-gradient hover:text-white">JOURNEY</span>
            </h2>
          </div>

          <motion.a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-white/[0.02] border border-[#ee2a7b]/30 text-white font-display font-black text-sm uppercase tracking-wider backdrop-blur-md hover:bg-white hover:text-black hover:border-white transition-all duration-300 w-full sm:w-auto text-center justify-center cursor-pointer"
          >
            <span>@yash.kanojiya</span>
            <ArrowUpRight className="h-4.5 w-4.5 text-[#ee2a7b] group-hover:text-black" />
          </motion.a>
        </div>

        {/* Mockup Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6" id="insta-posts-grid">
          {instaPosts.map((post) => (
            <motion.a
              key={post.id}
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -6 }}
              className="relative aspect-square rounded-2xl overflow-hidden group shadow-lg shadow-black/80 border border-white/5 cursor-pointer"
            >
              {/* Image Post */}
              <img
                src={post.img}
                alt="YK Fitness Instagram Post Mockup"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover filter brightness-95 group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              {/* Hover Dark Overlay with stats */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6 z-10">
                <div className="flex items-center gap-1.5 text-white">
                  <Heart className="h-5 w-5 fill-current text-rose-500" />
                  <span className="font-mono text-xs font-bold">{post.hearts}</span>
                </div>
                
                <div className="flex items-center gap-1.5 text-white">
                  <MessageCircle className="h-5 w-5 fill-current text-[#7993B8]" />
                  <span className="font-mono text-xs font-bold">{post.comments}</span>
                </div>
              </div>

              {/* Decorative Insta Icon in Bottom Right corner */}
              <div className="absolute top-4 right-4 h-8 w-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center opacity-100 group-hover:opacity-0 transition-opacity duration-300 z-10 border border-white/10">
                <InstaIcon className="h-4 w-4 text-white" />
              </div>
            </motion.a>
          ))}
        </div>

        {/* Decorative Grid Footer */}
        <div className="text-center mt-10" id="insta-bottom-indicator">
          <p className="font-mono text-[10px] sm:text-xs text-neutral-500 uppercase tracking-widest leading-none">
            ⚡ Daily workouts, Macro recipes, and motivational standards posted on stories
          </p>
        </div>

      </div>
    </section>
  );
}
