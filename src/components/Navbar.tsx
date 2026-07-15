import { useState, useEffect } from "react";
import { Menu, X, Phone, MapPin, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  onNavClick: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ onNavClick, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Why Us", id: "why-us" },
    { name: "Signature", id: "signature" },
    { name: "Menu", id: "menu" },
    { name: "Branches", id: "branches" },
    { name: "Reviews", id: "reviews" },
    { name: "Contact", id: "contact" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setIsOpen(false);
    onNavClick(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "glass-nav py-3 shadow-md"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <button
          onClick={() => handleLinkClick("home")}
          className="flex items-center gap-3 text-left focus:outline-none group cursor-pointer"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-full border border-accent bg-primary text-accent shadow-inner transition-transform duration-500 group-hover:rotate-12">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-serif font-bold text-sm md:text-base leading-none text-primary uppercase tracking-wider flex items-center gap-1">
              Sri Chakreshwari
            </h1>
            <span className="text-[10px] md:text-xs font-sans tracking-widest text-accent uppercase font-semibold">
              Veg Family Restaurant
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className={`font-sans text-xs uppercase tracking-widest font-semibold transition-all duration-300 relative py-2 focus:outline-none cursor-pointer ${
                activeSection === link.id
                  ? "text-accent"
                  : "text-primary hover:text-accent"
              }`}
            >
              {link.name}
              {activeSection === link.id && (
                <motion.div
                  layoutId="activeUnderline"
                  className="absolute bottom-0 left-0 w-full h-[2px] bg-accent"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* CTA Buttons (Desktop) */}
        <div className="hidden lg:flex items-center gap-4">
          <button
            onClick={() => handleLinkClick("branches")}
            className="flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-primary hover:text-accent transition-colors py-2 px-3 border border-primary/10 rounded-full hover:border-accent cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5" />
            Our Branches
          </button>
          <a
            href="tel:+918254230987"
            className="bg-primary hover:bg-accent hover:text-primary text-brand-bg text-xs font-bold uppercase tracking-widest py-2.5 px-5 rounded-full shadow-md transition-all duration-300 flex items-center gap-2 cursor-pointer border border-transparent hover:border-primary/20"
          >
            <Phone className="w-3.5 h-3.5" />
            Call Kundapura
          </a>
        </div>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden flex items-center justify-center p-2 rounded-full border border-primary/10 text-primary hover:text-accent hover:border-accent transition-all focus:outline-none cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden absolute top-full left-0 w-full bg-brand-bg shadow-xl border-b border-primary/5 py-8 px-6 flex flex-col gap-6"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`text-left font-serif text-lg tracking-wide py-2 focus:outline-none transition-colors border-b border-primary/5 cursor-pointer ${
                    activeSection === link.id
                      ? "text-accent font-semibold"
                      : "text-primary"
                  }`}
                >
                  {link.name}
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-primary/5">
              <button
                onClick={() => handleLinkClick("branches")}
                className="w-full flex items-center justify-center gap-2 py-3 px-5 border border-primary/20 hover:border-accent text-primary font-semibold rounded-full text-sm transition-colors cursor-pointer"
              >
                <MapPin className="w-4 h-4" />
                Find Our Branches
              </button>
              <a
                href="tel:+918254230987"
                className="w-full bg-primary text-brand-bg flex items-center justify-center gap-2 py-3 px-5 rounded-full font-semibold text-sm transition-colors hover:bg-accent hover:text-primary cursor-pointer"
              >
                <Phone className="w-4 h-4" />
                Call Kundapura
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
