import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Phone, Compass, ArrowDown } from "lucide-react";
import { IMAGES } from "../data";

interface HeroProps {
  onCtasClick: (sectionId: string) => void;
}

const HERO_PHOTOS = [
  {
    url: IMAGES.heroDosa,
    tagline: "Pure Veg Coastal Heritage",
    title: "Sri Chakreshwari",
    subtitle: "Veg Family Restaurant",
    description: "Savor the legendary culinary craftsmanship of Coastal Karnataka. From crispy golden Udupi dosas to fiery Kundapura-style ghee roast delicacies, we serve pure vegetarian joy for the entire family."
  },
  {
    url: IMAGES.paneerGheeRoast,
    tagline: "Authentic Coastal Delicacy",
    title: "Legendary Paneer Ghee Roast",
    subtitle: "Fiery, Rich & Decadent Spice Mix",
    description: "Crafted using a secret heirloom blend of local spices, slow-cooked in premium direct-farm ghee for an unforgettable melt-in-the-mouth texture."
  },
  {
    url: IMAGES.restaurantAmbiance,
    tagline: "Luxurious Dining Space",
    title: "A Premium Family Ambiance",
    subtitle: "Sophisticated Comfort & Ample Parking",
    description: "Whether celebrating with family or refuel-stopping on the NH 66 highway, enjoy hospitality at its finest in our meticulously curated air-conditioned and open-air zones."
  },
  {
    url: IMAGES.southIndianMeals,
    tagline: "Royal Culinary Tradition",
    title: "Authentic South Indian Feast",
    subtitle: "Piping Hot & Served On Banana Leaves",
    description: "Relish the timeless luxury of a traditional coastal feast, featuring fragrant native rice, fresh local curries, house-crafted rasam, and classic payasam."
  }
];

export default function Hero({ onCtasClick }: HeroProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % HERO_PHOTOS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-primary"
    >
      {/* Background Image Slideshow with smooth crossfade and subtle Ken Burns zoom */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={currentIndex}
            initial={{ scale: 1.12, opacity: 0 }}
            animate={{ scale: 1.0, opacity: 0.70 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: `url(${HERO_PHOTOS[currentIndex].url})`,
            }}
          />
        </AnimatePresence>
        {/* Editorial Dark Forest Green and Gold radial vignette to guarantee text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/75 to-primary/30 z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#1E3A34_95%)] pointer-events-none z-10" />
      </div>

      {/* Decorative Traditional Border Framing */}
      <div className="absolute inset-4 md:inset-8 border border-accent/10 z-10 pointer-events-none rounded-xl" />
      <div className="absolute top-12 left-12 w-6 h-6 border-t-2 border-l-2 border-accent/30 z-10 pointer-events-none rounded-tl-lg hidden md:block" />
      <div className="absolute top-12 right-12 w-6 h-6 border-t-2 border-r-2 border-accent/30 z-10 pointer-events-none rounded-tr-lg hidden md:block" />
      <div className="absolute bottom-12 left-12 w-6 h-6 border-b-2 border-l-2 border-accent/30 z-10 pointer-events-none rounded-bl-lg hidden md:block" />
      <div className="absolute bottom-12 right-12 w-6 h-6 border-b-2 border-r-2 border-accent/30 z-10 pointer-events-none rounded-br-lg hidden md:block" />

      {/* Hero Core Content (Dynamic state change for matching texts) */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 md:px-12 text-center text-brand-bg flex flex-col items-center mt-12">
        {/* Floating Traditional Leaf Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/30 bg-primary/40 backdrop-blur-md mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
          <span className="text-[10px] md:text-xs font-sans tracking-widest font-bold text-accent uppercase">
            {HERO_PHOTOS[currentIndex].tagline}
          </span>
        </div>

        {/* Elegant typography pairing: Traditional Serif Headings and modern sans-serif */}
        <h2 className="font-serif text-3xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-brand-bg mb-4 leading-[1.1] min-h-[120px] md:min-h-[160px] flex flex-col justify-center">
          <span className="block transition-all duration-700">
            {HERO_PHOTOS[currentIndex].title}
          </span>
          <span className="block font-sans text-xl md:text-3xl lg:text-4xl text-stroke-gold text-accent mt-2 tracking-widest uppercase font-light">
            {HERO_PHOTOS[currentIndex].subtitle}
          </span>
        </h2>

        <p className="max-w-2xl font-sans text-sm md:text-base text-brand-bg/85 leading-relaxed tracking-wide mb-10 min-h-[60px]">
          {HERO_PHOTOS[currentIndex].description}
        </p>

        {/* Interactive Luxury Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <button
            onClick={() => onCtasClick("menu")}
            className="w-full sm:w-auto bg-gold-gradient hover:shadow-[0_10px_25px_-5px_rgba(201,162,39,0.4)] text-primary font-bold text-xs uppercase tracking-widest py-4 px-8 rounded-full flex items-center justify-center gap-2.5 transition-all duration-300 cursor-pointer group"
          >
            Explore Menu
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <a
            href="tel:+918254230987"
            className="w-full sm:w-auto border border-brand-bg/20 hover:border-accent bg-brand-bg/5 hover:bg-brand-bg/10 text-brand-bg text-xs font-bold uppercase tracking-widest py-4 px-8 rounded-full flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer"
          >
            <Phone className="w-4 h-4 text-accent" />
            Call Kundapura
          </a>

          <button
            onClick={() => onCtasClick("branches")}
            className="w-full sm:w-auto border border-brand-bg/20 hover:border-accent bg-brand-bg/5 hover:bg-brand-bg/10 text-brand-bg text-xs font-bold uppercase tracking-widest py-4 px-8 rounded-full flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer"
          >
            <Compass className="w-4 h-4 text-accent" />
            Our Branches
          </button>
        </div>
      </div>

      {/* Elegant Vertical Slide Control Indicators (Luxury design pattern) */}
      <div className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 z-20 hidden sm:flex flex-col gap-3.5 items-end">
        {HERO_PHOTOS.map((photo, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className="group flex items-center gap-3 focus:outline-none cursor-pointer"
            aria-label={`Go to slide ${idx + 1}`}
          >
            <span className={`text-[9px] font-mono tracking-widest transition-all duration-300 ${
              idx === currentIndex ? "text-accent font-bold" : "text-brand-bg/40 opacity-0 group-hover:opacity-100"
            }`}>
              {String(idx + 1).padStart(2, '0')}
            </span>
            <div className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === currentIndex ? "w-8 bg-gold-gradient" : "w-2.5 bg-brand-bg/30 hover:bg-brand-bg/60"
            }`} />
          </button>
        ))}
      </div>

      {/* Elegant scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
        <span className="text-[9px] uppercase tracking-widest font-semibold text-accent/60 font-sans">
          Scroll To Savor
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          onClick={() => onCtasClick("about")}
          className="flex items-center justify-center w-8 h-8 rounded-full border border-accent/20 text-accent hover:border-accent cursor-pointer transition-colors"
        >
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </div>
    </section>
  );
}
