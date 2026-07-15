import { motion } from "motion/react";
import { Sparkles, Leaf, Award, Heart } from "lucide-react";
import { IMAGES } from "../data";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-brand-bg relative overflow-hidden">
      {/* Decorative background vectors */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Narrative Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/10 bg-white/50 mb-4 shadow-sm">
              <Sparkles className="w-4.5 h-4.5 text-accent" />
              <span className="text-[10px] md:text-xs font-sans tracking-widest font-bold text-primary uppercase">
                The Legacy of Taste
              </span>
            </div>

            <h2 className="font-serif text-3xl md:text-5xl font-semibold tracking-tight text-primary mb-6 leading-tight">
              A Culinary Sanctuary Born in <span className="italic text-accent">Coastal Karnataka</span>
            </h2>

            <p className="font-sans text-sm md:text-base text-text-muted leading-relaxed mb-6">
              Founded on the values of absolute purity, hospitality, and uncompromised quality, <strong>Sri Chakreshwari Veg Family Restaurant</strong> has been the definitive dining destination for families traveling through Kundapura and Hemmady. 
            </p>

            <p className="font-sans text-sm md:text-base text-text-muted leading-relaxed mb-8">
              We take deep pride in presenting local recipes handed down through generations. Our world-famous **Paneer Ghee Roast** and crispy **Golden Dosas** are cooked using premium organic cow ghee, fresh native spice blends milled in our private spice house, and vegetables sourced directly from regional farmers. In our kitchen, cooking is not just preparing food; it is a sacred act of hospitality.
            </p>

            {/* Micro Feature Grid inside About */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full pt-4 border-t border-primary/10">
              <div className="flex flex-col">
                <div className="flex items-center gap-2 mb-2">
                  <Award className="w-5 h-5 text-accent" />
                  <span className="font-serif font-bold text-xl text-primary">25+ Yrs</span>
                </div>
                <p className="text-xs text-text-muted font-sans tracking-wide leading-relaxed">
                  Of uncompromising culinary trust and satisfaction.
                </p>
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-2 mb-2">
                  <Leaf className="w-5 h-5 text-accent" />
                  <span className="font-serif font-bold text-xl text-primary">100% Pure</span>
                </div>
                <p className="text-xs text-text-muted font-sans tracking-wide leading-relaxed">
                  Strictly vegetarian kitchen with FSSAI-gold hygiene.
                </p>
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-2 mb-2">
                  <Heart className="w-5 h-5 text-accent" />
                  <span className="font-serif font-bold text-xl text-primary">Family First</span>
                </div>
                <p className="text-xs text-text-muted font-sans tracking-wide leading-relaxed">
                  A cozy layout planned entirely for grand family gatherings.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Premium Image Layout with Offset Frames */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative z-10"
            >
              {/* Gold Geometric Frame Behind Image */}
              <div className="absolute -inset-4 border-2 border-accent/20 rounded-xl translate-x-4 translate-y-4 pointer-events-none z-0" />
              
              {/* Primary Image Container */}
              <div className="relative overflow-hidden rounded-xl shadow-2xl border border-primary/5 z-10 aspect-video lg:aspect-square">
                <img
                  src={IMAGES.restaurantAmbiance}
                  alt="Sri Chakreshwari Family Ambiance"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent pointer-events-none" />
              </div>

              {/* Floating Award/Trust Tag */}
              <div className="absolute -bottom-6 -left-6 bg-primary text-brand-bg p-5 rounded-lg shadow-xl border border-accent/20 z-20 max-w-[200px] hidden sm:block">
                <h4 className="font-serif text-accent font-bold text-sm tracking-wide mb-1">
                  Atithi Devo Bhava
                </h4>
                <p className="text-[10px] text-brand-bg/70 leading-relaxed font-sans">
                  We believe our guests are absolute representations of the Divine.
                </p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
