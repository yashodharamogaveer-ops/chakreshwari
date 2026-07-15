import { motion } from "motion/react";
import { Star, MessageSquare, Sparkles, Flame, Heart } from "lucide-react";
import { MENU_ITEMS } from "../data";

export default function SignatureDishes() {
  // Grab the 3 primary signature dishes with high-quality generated photos
  const signatures = MENU_ITEMS.filter((item) => item.isSignature === true && item.rating && item.rating >= 4.9).slice(0, 3);

  const handleWhatsAppOrder = (itemName: string) => {
    const text = encodeURIComponent(
      `Hello Sri Chakreshwari Restaurant, I am browsing your premium website and would love to reserve a table/order your signature dish: *${itemName}*. Please let me know its availability today!`
    );
    window.open(`https://wa.me/918254230987?text=${text}`, "_blank");
  };

  return (
    <section id="signature" className="py-24 bg-brand-bg relative overflow-hidden">
      {/* Editorial aesthetic: faint large traditional text background */}
      <div className="absolute -right-48 top-1/4 text-stroke-gold text-primary/5 font-serif text-[180px] font-bold tracking-widest uppercase pointer-events-none select-none">
        CHAKRESHWARI
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="text-left max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/10 bg-white mb-4 shadow-sm">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-[10px] md:text-xs font-sans tracking-widest font-bold text-primary uppercase">
                Chef's Masterpieces
              </span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-semibold tracking-tight text-primary leading-tight">
              The <span className="italic text-accent">Signature Selection</span>
            </h2>
          </div>
          <p className="font-sans text-xs md:text-sm text-text-muted max-w-sm text-left md:text-right leading-relaxed">
            Our culinary team has crafted these iconic dishes over decades of perfection, defining the authentic taste profile of coastal Karnataka.
          </p>
        </div>

        {/* Signature Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {signatures.map((dish, index) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-white rounded-2xl overflow-hidden shadow-xl border border-primary/5 flex flex-col justify-between transition-transform duration-500 hover:-translate-y-2 group"
            >
              {/* Product Visual Frame */}
              <div className="relative overflow-hidden aspect-[4/3] w-full bg-brand-bg">
                {/* Overlay Badges */}
                <div className="absolute top-4 left-4 z-20 flex flex-col gap-2">
                  <span className="bg-primary text-accent text-[9px] uppercase tracking-widest font-bold px-3 py-1 rounded-full border border-accent/20 shadow-md flex items-center gap-1.5">
                    <Sparkles className="w-2.5 h-2.5 fill-accent" />
                    Signature
                  </span>
                  {dish.isSpicy && (
                    <span className="bg-red-950 text-red-400 text-[9px] uppercase tracking-widest font-bold px-3 py-1 rounded-full border border-red-500/20 shadow-md flex items-center gap-1">
                      <Flame className="w-2.5 h-2.5 fill-current" />
                      Kundapura Spicy
                    </span>
                  )}
                  {dish.isPopular && !dish.isSpicy && (
                    <span className="bg-amber-950 text-amber-400 text-[9px] uppercase tracking-widest font-bold px-3 py-1 rounded-full border border-amber-500/20 shadow-md flex items-center gap-1">
                      <Heart className="w-2.5 h-2.5 fill-current" />
                      Guest Favorite
                    </span>
                  )}
                </div>

                <div className="absolute top-4 right-4 z-20 bg-white/95 backdrop-blur-md text-primary font-bold text-xs px-3.5 py-1.5 rounded-full border border-primary/5 shadow-md flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-accent text-accent" />
                  {dish.rating?.toFixed(1)}
                </div>

                {/* Main Food Image */}
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual subtle shadow fade */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
              </div>

              {/* Card Body Information */}
              <div className="p-8 flex flex-col justify-between flex-grow text-left">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <h3 className="font-serif font-bold text-xl text-primary leading-snug group-hover:text-accent transition-colors duration-300">
                      {dish.name}
                    </h3>
                    <span className="font-serif font-bold text-lg text-primary bg-brand-bg px-3 py-1 rounded-lg border border-primary/5">
                      ₹{dish.price}
                    </span>
                  </div>

                  <p className="font-sans text-xs md:text-sm text-text-muted leading-relaxed mb-6">
                    {dish.description}
                  </p>
                </div>

                {/* Order / Inquiry WhatsApp Button */}
                <button
                  onClick={() => handleWhatsAppOrder(dish.name)}
                  className="w-full bg-brand-bg hover:bg-primary text-primary hover:text-accent border border-primary/10 hover:border-transparent font-sans font-bold text-xs uppercase tracking-widest py-3.5 px-5 rounded-full flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer group-hover:bg-primary group-hover:text-brand-bg group-hover:shadow-md"
                >
                  <MessageSquare className="w-4 h-4 text-accent" />
                  Order / Inquire via WhatsApp
                </button>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
