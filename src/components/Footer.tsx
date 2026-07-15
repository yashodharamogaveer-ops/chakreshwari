import { Sparkles, Phone, MapPin, Clock, Facebook, Instagram, Twitter } from "lucide-react";

interface FooterProps {
  onLinkClick: (sectionId: string) => void;
}

export default function Footer({ onLinkClick }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-brand-bg relative overflow-hidden pt-20 pb-10 border-t border-accent/20">
      {/* Visual background rings */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-brand-bg/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-brand-bg/10 text-left">
          
          {/* Column 1: Branding */}
          <div className="space-y-6">
            <button
              onClick={() => onLinkClick("home")}
              className="flex items-center gap-3 text-left focus:outline-none group cursor-pointer"
            >
              <div className="relative flex items-center justify-center w-10 h-10 rounded-full border border-accent/30 bg-primary/40 text-accent shadow-inner">
                <Sparkles className="w-5 h-5 fill-accent" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-base leading-none text-brand-bg uppercase tracking-wider">
                  Sri Chakreshwari
                </h3>
                <span className="text-[10px] font-sans tracking-widest text-accent uppercase font-semibold">
                  Veg Family Restaurant
                </span>
              </div>
            </button>
            <p className="font-sans text-xs md:text-sm text-brand-bg/75 leading-relaxed">
              The culinary standard of pure vegetarian dining in Coastal Karnataka. From generation-old recipes to pristine modern-day kitchens, we craft meals that bring families together.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-brand-bg/10 hover:border-accent text-brand-bg hover:text-accent transition-all duration-300 flex items-center justify-center cursor-pointer"
                aria-label="Facebook Link"
              >
                <Facebook className="w-4 h-4 fill-current" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-brand-bg/10 hover:border-accent text-brand-bg hover:text-accent transition-all duration-300 flex items-center justify-center cursor-pointer"
                aria-label="Instagram Link"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-brand-bg/10 hover:border-accent text-brand-bg hover:text-accent transition-all duration-300 flex items-center justify-center cursor-pointer"
                aria-label="Twitter Link"
              >
                <Twitter className="w-4 h-4 fill-current" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-6">
            <h4 className="font-serif font-bold text-lg text-accent tracking-wide uppercase">
              Explore Section
            </h4>
            <ul className="space-y-3 font-sans text-xs md:text-sm text-brand-bg/85 font-medium">
              {[
                { name: "Home Welcome", id: "home" },
                { name: "Our Sacred Story", id: "about" },
                { name: "Why Diners Choose Us", id: "why-us" },
                { name: "Signature Dishes", id: "signature" },
                { name: "Complete Menu", id: "menu" },
                { name: "Locate Branches", id: "branches" },
                { name: "Verified Reviews", id: "reviews" }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onLinkClick(link.id)}
                    className="hover:text-accent transition-all duration-300 flex items-center gap-1 cursor-pointer focus:outline-none"
                  >
                    <span>•</span>
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Branches Quick Coordinates */}
          <div className="space-y-6">
            <h4 className="font-serif font-bold text-lg text-accent tracking-wide uppercase">
              Our Locations
            </h4>
            <div className="space-y-4 text-xs md:text-sm text-brand-bg/80 leading-relaxed font-sans">
              <div>
                <p className="font-serif text-brand-bg font-semibold text-sm mb-1">
                  Kundapura Head Branch
                </p>
                <p className="opacity-80">Opp. Gov Junior College, Kundapura</p>
                <a href="tel:+918254230987" className="text-accent hover:underline flex items-center gap-1 mt-1">
                  <Phone className="w-3.5 h-3.5" />
                  +91 8254 230987
                </a>
              </div>

              <div className="pt-2 border-t border-brand-bg/10">
                <p className="font-serif text-brand-bg font-semibold text-sm mb-1">
                  Hemmady Highway Branch
                </p>
                <p className="opacity-80">Near Junction NH66, Hemmady</p>
                <a href="tel:+918254287654" className="text-accent hover:underline flex items-center gap-1 mt-1">
                  <Phone className="w-3.5 h-3.5" />
                  +91 8254 287654
                </a>
              </div>
            </div>
          </div>

          {/* Column 4: Operational timings */}
          <div className="space-y-6">
            <h4 className="font-serif font-bold text-lg text-accent tracking-wide uppercase">
              Opening Hours
            </h4>
            <div className="space-y-4 text-xs md:text-sm text-brand-bg/80 leading-relaxed font-sans">
              <div className="flex gap-3">
                <Clock className="w-5 h-5 text-accent shrink-0" />
                <div>
                  <p className="font-serif text-brand-bg font-semibold text-sm">
                    Open Every Single Day
                  </p>
                  <p className="opacity-80 mt-1">
                    7:00 AM - 10:30 PM <br />
                    (Including National Holidays)
                  </p>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-brand-bg/10">
                <MapPin className="w-5 h-5 text-accent shrink-0" />
                <div>
                  <p className="font-serif text-brand-bg font-semibold text-sm">
                    Coastal Karnataka
                  </p>
                  <p className="opacity-80 mt-1">
                    Serving Kundapura & Hemmady communities since generations.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom Strip */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-10 text-xs text-brand-bg/60 font-sans tracking-wide">
          <p>© {currentYear} Sri Chakreshwari Veg Family Restaurant. All Rights Reserved.</p>
          <div className="flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-widest text-accent">
            <span>Atithi Devo Bhava</span>
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span>Pure Vegetarian Excellence</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
