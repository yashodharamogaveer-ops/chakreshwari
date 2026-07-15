import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles } from "lucide-react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import WhyChooseUs from "./components/WhyChooseUs";
import SignatureDishes from "./components/SignatureDishes";
import FullMenu from "./components/FullMenu";
import Branches from "./components/Branches";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingActions from "./components/FloatingActions";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("home");

  // Premium initial load simulation
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  // Monitor Scroll Position to Track Active Sections
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "home",
        "about",
        "why-us",
        "signature",
        "menu",
        "branches",
        "reviews",
        "contact"
      ];
      
      const scrollPosition = window.scrollY + 140; // navigation offset

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Dynamic Title Update for Advanced SEO Integration
  useEffect(() => {
    if (loading) return;
    
    const titles: { [key: string]: string } = {
      home: "Sri Chakreshwari Veg Family Restaurant | Kundapura & Hemmady",
      about: "About Us - Heritage Pure Veg Cuisine | Sri Chakreshwari",
      "why-us": "Why Choose Us - Exceptional Dining Standards | Sri Chakreshwari",
      signature: "Legendary Signature Dishes - Paneer Ghee Roast | Sri Chakreshwari",
      menu: "Our 100% Pure Vegetarian Menu | Sri Chakreshwari",
      branches: "Locations & Contact: Kundapura & Hemmady Branches | Sri Chakreshwari",
      reviews: "Guest Experiences & Diner Reviews | Sri Chakreshwari",
      contact: "Reserve a Table & Online Booking | Sri Chakreshwari"
    };

    if (titles[activeSection]) {
      document.title = titles[activeSection];
    }
  }, [activeSection, loading]);

  // Custom Smooth Scrolling coordinate mapping
  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80; // height of fixed glass header
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth"
      });
      setActiveSection(sectionId);
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg relative selection:bg-accent selection:text-primary">
      <AnimatePresence mode="wait">
        {loading ? (
          /* Premium Agency-Level Landing Loader */
          <motion.div
            key="pre-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-primary flex flex-col items-center justify-center gap-6"
          >
            {/* Spinning Gold Indicator */}
            <div className="relative flex items-center justify-center">
              <div className="gold-loader" />
              <Sparkles className="w-6 h-6 text-accent absolute animate-pulse" />
            </div>

            {/* Typography Animation */}
            <div className="text-center">
              <motion.h2
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="font-serif text-2xl md:text-3xl font-bold tracking-widest text-brand-bg uppercase"
              >
                Sri Chakreshwari
              </motion.h2>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="text-[10px] md:text-xs font-sans tracking-[0.25em] text-accent uppercase font-semibold block mt-1"
              >
                Veg Family Restaurant
              </motion.span>
            </div>
          </motion.div>
        ) : (
          /* Main Polished Web Presentation */
          <motion.div
            key="main-app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col"
          >
            {/* Navigation Bar */}
            <Navbar
              activeSection={activeSection}
              onNavClick={handleScrollToSection}
            />

            {/* Landing Banner */}
            <Hero onCtasClick={handleScrollToSection} />

            {/* Core Brand Narrative */}
            <About />

            {/* Bento features */}
            <WhyChooseUs />

            {/* Showcase items */}
            <SignatureDishes />

            {/* Complete Interactive Menu */}
            <FullMenu />

            {/* Location cards with interactive maps */}
            <Branches />

            {/* Testimonials Review Slider */}
            <Testimonials />

            {/* Interactive table booking reservation */}
            <Contact />

            {/* Footer */}
            <Footer onLinkClick={handleScrollToSection} />

            {/* Micro-interaction Floating Actions */}
            <FloatingActions />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
