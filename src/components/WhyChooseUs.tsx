import React from "react";
import { motion } from "motion/react";
import { 
  Leaf, 
  ShieldCheck, 
  Heart, 
  Zap, 
  Sparkles, 
  Car, 
  Users, 
  Award 
} from "lucide-react";
import { WHY_CHOOSE_US } from "../data";

// Helper to map dynamic string name to Lucide Icon component
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Leaf,
  ShieldCheck,
  Heart,
  Zap,
  Sparkles,
  Car,
  Users,
  Award
};

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 bg-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-radial-gradient from-brand-bg/50 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/10 bg-brand-bg/80 mb-4 shadow-sm">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-[10px] md:text-xs font-sans tracking-widest font-bold text-primary uppercase">
              Our Foundations
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold tracking-tight text-primary mb-4 leading-tight">
            Crafting Unforgettable <span className="italic text-accent">Dining Experiences</span>
          </h2>
          <p className="font-sans text-sm md:text-base text-text-muted leading-relaxed">
            Every plate we serve is backed by our strict commitment to flavor authenticity, absolute cleanliness, and the warmth of traditional hospitality.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHY_CHOOSE_US.map((item, index) => {
            const IconComponent = iconMap[item.iconName] || Award;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="luxury-card p-8 rounded-xl flex flex-col items-start text-left cursor-default group"
              >
                {/* Icon Wrapper with glowing hover state */}
                <div className="w-12 h-12 rounded-full flex items-center justify-center bg-brand-bg text-primary group-hover:bg-primary group-hover:text-accent transition-all duration-500 mb-6 border border-primary/5 group-hover:border-transparent group-hover:shadow-lg">
                  <IconComponent className="w-5 h-5 transition-transform duration-500 group-hover:scale-110" />
                </div>

                <h3 className="font-serif font-semibold text-lg text-primary mb-3 group-hover:text-accent transition-colors duration-300">
                  {item.title}
                </h3>
                
                <p className="font-sans text-xs md:text-sm text-text-muted leading-relaxed group-hover:text-text-dark transition-colors duration-300">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
