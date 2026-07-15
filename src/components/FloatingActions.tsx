import { useState, useEffect } from "react";
import { MessageSquare, Phone, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function FloatingActions() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const handleWhatsAppChat = () => {
    const text = encodeURIComponent(
      "Hello Sri Chakreshwari, I am browsing your restaurant website and have a query. Please assist me!"
    );
    window.open(`https://wa.me/918254230987?text=${text}`, "_blank");
  };

  return (
    <>
      {/* Left-side Floating Back to Top Button */}
      <div className="fixed bottom-6 left-6 z-40 flex flex-col items-center gap-3">
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              key="back-to-top"
              initial={{ scale: 0, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0, opacity: 0, y: 10 }}
              transition={{ duration: 0.3 }}
              onClick={scrollToTop}
              className="w-12 h-12 rounded-full bg-primary hover:bg-accent text-accent hover:text-primary shadow-lg shadow-primary/30 flex items-center justify-center cursor-pointer transition-all hover:-translate-y-1 group relative focus:outline-none"
              aria-label="Back to Top"
            >
              <ChevronUp className="w-5 h-5 stroke-[2.5]" />
              <span className="absolute left-full ml-3 bg-primary text-brand-bg text-[10px] uppercase font-sans font-bold tracking-widest px-3 py-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md whitespace-nowrap">
                Back to Top
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Right-side Floating Social/Contact Actions */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-center gap-3">
        <AnimatePresence>
          {/* Floating WhatsApp Action */}
          <motion.button
            key="whatsapp-float"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            onClick={handleWhatsAppChat}
            className="w-12 h-12 rounded-full bg-green-600 hover:bg-green-500 text-white shadow-lg shadow-green-600/30 flex items-center justify-center cursor-pointer transition-all hover:-translate-y-1 group relative focus:outline-none"
            title="Chat with us on WhatsApp"
          >
            <MessageSquare className="w-5 h-5 fill-current" />
            <span className="absolute right-full mr-3 bg-primary text-brand-bg text-[10px] uppercase font-sans font-bold tracking-widest px-3 py-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md whitespace-nowrap">
              WhatsApp Live Chat
            </span>
          </motion.button>

          {/* Floating Call Action */}
          <motion.a
            key="call-float"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            href="tel:+918254230987"
            className="w-12 h-12 rounded-full bg-accent hover:bg-amber-500 text-primary shadow-lg shadow-accent/30 flex items-center justify-center cursor-pointer transition-all hover:-translate-y-1 group relative focus:outline-none"
            title="Call Restaurant Hotlines"
          >
            <Phone className="w-5 h-5 fill-current" />
            <span className="absolute right-full mr-3 bg-primary text-brand-bg text-[10px] uppercase font-sans font-bold tracking-widest px-3 py-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md whitespace-nowrap">
              Call Restaurant
            </span>
          </motion.a>
        </AnimatePresence>
      </div>
    </>
  );
}
