import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Utensils, 
  Coffee, 
  Compass, 
  Layers, 
  Flame, 
  Soup, 
  Candy, 
  IceCream, 
  Star, 
  Search, 
  MessageSquare,
  Sparkles
} from "lucide-react";
import { MENU_ITEMS, MENU_CATEGORIES } from "../data";

// Map category icons dynamically
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Utensils,
  Coffee,
  Compass,
  Layers,
  Flame,
  Soup,
  Candy,
  IceCream
};

export default function FullMenu() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleWhatsAppInquiry = (itemName: string) => {
    const text = encodeURIComponent(
      `Hello Sri Chakreshwari, I would like to inquire about the pricing/availability of *${itemName}* at your branch. Thank you!`
    );
    window.open(`https://wa.me/918254230987?text=${text}`, "_blank");
  };

  return (
    <section id="menu" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/10 bg-brand-bg mb-4 shadow-sm">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-[10px] md:text-xs font-sans tracking-widest font-bold text-primary uppercase">
              The Epicurean Journey
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold tracking-tight text-primary mb-4 leading-tight">
            Our Complete <span className="italic text-accent">Gourmet Menu</span>
          </h2>
          <p className="font-sans text-sm md:text-base text-text-muted">
            Explore our extensive selection of authentic pure vegetarian recipes, freshly prepared by our coastal chefs. Use categories or search below to find your favorites.
          </p>
        </div>

        {/* Search Bar & Categories Container */}
        <div className="flex flex-col gap-8 mb-12">
          {/* Real-time search bar */}
          <div className="relative max-w-md mx-auto w-full">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-text-muted">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              placeholder="Search dishes (e.g. Dosa, Paneer, Biryani...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-brand-bg/50 border border-primary/10 rounded-full py-3.5 pl-11 pr-5 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all text-primary placeholder:text-text-muted/60"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-xs uppercase tracking-widest font-bold text-accent hover:text-primary transition-colors focus:outline-none"
              >
                Clear
              </button>
            )}
          </div>

          {/* Interactive Category Tabs */}
          <div className="flex items-center gap-3 overflow-x-auto pb-4 px-2 -mx-4 justify-start lg:justify-center no-scrollbar">
            {MENU_CATEGORIES.map((category) => {
              const IconComponent = iconMap[category.iconName] || Utensils;
              const isSelected = selectedCategory === category.id;
              
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center gap-2 px-5 py-3 rounded-full text-xs font-sans font-bold uppercase tracking-wider border transition-all duration-300 focus:outline-none shrink-0 cursor-pointer ${
                    isSelected
                      ? "bg-primary text-accent border-transparent shadow-lg shadow-primary/10"
                      : "bg-white text-primary border-primary/10 hover:border-accent hover:text-accent hover:bg-brand-bg"
                  }`}
                >
                  <IconComponent className="w-4 h-4" />
                  {category.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Items Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="luxury-card rounded-2xl overflow-hidden flex flex-col justify-between group h-full"
              >
                {/* Visual Thumbnail */}
                <div className="relative aspect-video w-full overflow-hidden bg-brand-bg">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full border border-primary/5 shadow-sm text-[10px] font-sans font-bold text-primary flex items-center gap-1">
                    <Star className="w-3 h-3 fill-accent text-accent" />
                    {item.rating ? item.rating.toFixed(1) : "4.8"}
                  </div>

                  {/* Badges on left */}
                  <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
                    {item.isSignature && (
                      <span className="bg-primary text-accent text-[8px] uppercase tracking-widest font-bold px-2 py-0.5 rounded-full border border-accent/20">
                        Chef's Special
                      </span>
                    )}
                    {item.isSpicy && (
                      <span className="bg-red-950 text-red-400 text-[8px] uppercase tracking-widest font-bold px-2 py-0.5 rounded-full border border-red-500/10">
                        Spicy
                      </span>
                    )}
                  </div>
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent pointer-events-none" />
                </div>

                {/* Info & Description */}
                <div className="p-6 flex flex-col justify-between flex-grow text-left">
                  <div className="mb-4">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h3 className="font-serif font-bold text-base md:text-lg text-primary leading-tight group-hover:text-accent transition-colors">
                        {item.name}
                      </h3>
                      <span className="font-serif font-bold text-base text-accent shrink-0">
                        ₹{item.price}
                      </span>
                    </div>
                    <p className="font-sans text-xs text-text-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <button
                    onClick={() => handleWhatsAppInquiry(item.name)}
                    className="w-full bg-brand-bg hover:bg-primary text-primary hover:text-accent font-sans font-semibold text-[10px] uppercase tracking-widest py-3 px-4 rounded-full flex items-center justify-center gap-1.5 transition-all duration-300 cursor-pointer border border-primary/5 hover:border-transparent"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-accent" />
                    Inquire availability
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="py-20 text-center">
            <Utensils className="w-12 h-12 text-accent/30 mx-auto mb-4" />
            <h3 className="font-serif font-semibold text-xl text-primary mb-2">No culinary items found</h3>
            <p className="font-sans text-xs md:text-sm text-text-muted">
              We couldn't find any dishes matching "{searchQuery}". Try browsing another category or clear search.
            </p>
            <button
              onClick={() => { setSelectedCategory("all"); setSearchQuery(""); }}
              className="mt-6 text-xs uppercase tracking-widest font-bold text-accent hover:text-primary transition-colors py-2 px-5 border border-accent/20 rounded-full hover:border-accent cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
