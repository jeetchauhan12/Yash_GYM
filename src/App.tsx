import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Programs from "./components/Programs";
import WhyChooseMe from "./components/WhyChooseMe";
import Transformations from "./components/Transformations";
import Testimonials from "./components/Testimonials";
import Instagram from "./components/Instagram";
import Contact from "./components/Contact";
import FloatingButtons from "./components/FloatingButtons";
import Footer from "./components/Footer";
import { motion } from "motion/react";

export default function App() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="bg-[#050505] text-white selection:bg-[#C17B8B] selection:text-black min-h-screen relative overflow-hidden"
    >
      {/* Background Atmosphere Glows from Design Theme */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#C17B8B] opacity-10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#7993B8] opacity-10 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10">
        {/* Sticky Navigation Header */}
        <Navbar />

        {/* Hero Section */}
        <Hero />

        {/* Meet Your Coach about section */}
        <About />

        {/* Elite service programs */}
        <Programs />

        {/* Features: why choose me */}
        <WhyChooseMe />

        {/* Before-After Interactive reveals */}
        <Transformations />

        {/* Luxury feedback testimonials */}
        <Testimonials />

        {/* Fine-toned instagram feed */}
        <Instagram />

        {/* Solid calls to action & contact form */}
        <Contact />

        {/* Footer legal & links */}
        <Footer />

        {/* Quick floating actions (Instagram, WhatsApp) */}
        <FloatingButtons />
      </div>
    </motion.div>
  );
}
