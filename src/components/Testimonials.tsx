import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, ChevronLeft, ChevronRight, Quote, Sparkles } from "lucide-react";
import { REVIEWS } from "../data";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  const review = REVIEWS[currentIndex];

  return (
    <section id="reviews" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-primary/3 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/3 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/10 bg-brand-bg mb-4 shadow-sm">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-[10px] md:text-xs font-sans tracking-widest font-bold text-primary uppercase">
              Guest Feedback
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold tracking-tight text-primary mb-4 leading-tight">
            Loved By <span className="italic text-accent">Families</span>
          </h2>
          
          {/* Mock Google Summary badge */}
          <div className="flex items-center justify-center gap-2.5 mt-4">
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-4.5 h-4.5 fill-accent text-accent" />
              ))}
            </div>
            <span className="font-sans text-xs md:text-sm font-bold text-primary">
              4.9/5 Rating
            </span>
            <span className="text-text-muted font-sans text-xs">
              (1,480+ Google Reviews)
            </span>
          </div>
        </div>

        {/* Testimonial Active Display Card with Framer Motion slide transition */}
        <div className="relative min-h-[380px] md:min-h-[300px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={review.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="w-full bg-brand-bg border border-primary/5 rounded-2xl p-8 md:p-12 shadow-lg relative text-left flex flex-col justify-between"
            >
              {/* Giant quote decorator */}
              <Quote className="absolute right-8 top-8 w-16 h-16 text-primary/5 pointer-events-none stroke-2" />

              <div>
                {/* Stars and Branch Tag */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                    ))}
                  </div>
                  <span className="bg-white px-3 py-1 rounded-full text-[10px] font-sans font-bold text-primary tracking-wide border border-primary/5 shadow-sm">
                    Visited {review.branch} Branch
                  </span>
                </div>

                {/* Main Review text */}
                <p className="font-serif italic text-base md:text-lg text-primary leading-relaxed mb-8">
                  "{review.text}"
                </p>
              </div>

              {/* Reviewer Meta Details */}
              <div className="flex items-center gap-4 pt-6 border-t border-primary/5">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover border border-accent shadow-sm"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-sans font-bold text-sm text-primary">
                    {review.name}
                  </h4>
                  <div className="flex items-center gap-1.5 text-[10px] font-sans text-text-muted">
                    <span>Verified Local Guide</span>
                    <span className="w-1 h-1 rounded-full bg-text-muted/40" />
                    <span>{review.date}</span>
                  </div>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Slider Navigations */}
        <div className="flex items-center justify-center gap-6 mt-8">
          <button
            onClick={handlePrev}
            className="w-11 h-11 rounded-full border border-primary/10 hover:border-accent text-primary hover:text-accent transition-all duration-300 flex items-center justify-center focus:outline-none cursor-pointer hover:shadow-md"
            aria-label="Previous Review"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Dots Indicator */}
          <div className="flex items-center gap-2">
            {REVIEWS.map((r, i) => (
              <button
                key={r.id}
                onClick={() => setCurrentIndex(i)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  currentIndex === i ? "w-6 bg-accent" : "w-2 bg-primary/25"
                }`}
                aria-label={`Go to review ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="w-11 h-11 rounded-full border border-primary/10 hover:border-accent text-primary hover:text-accent transition-all duration-300 flex items-center justify-center focus:outline-none cursor-pointer hover:shadow-md"
            aria-label="Next Review"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
}
