import { useState } from "react";
import { motion } from "motion/react";
import { 
  MapPin, 
  Phone, 
  Clock, 
  ExternalLink, 
  Compass, 
  Sparkles,
  Copy,
  Check
} from "lucide-react";
import { BRANCHES } from "../data";

export default function Branches() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyAddress = (address: string, id: string) => {
    navigator.clipboard.writeText(address);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <section id="branches" className="py-24 bg-brand-bg relative overflow-hidden">
      {/* Background radial overlays */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/10 bg-white mb-4 shadow-sm">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-[10px] md:text-xs font-sans tracking-widest font-bold text-primary uppercase">
              Locate Our Hospitality
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold tracking-tight text-primary mb-4 leading-tight">
            Our Premium <span className="italic text-accent">Branches</span>
          </h2>
          <p className="font-sans text-sm md:text-base text-text-muted">
            Visit us at either of our premium culinary locations. We are strategically situated to serve local residents and travelers with the absolute finest vegetarian feasts.
          </p>
        </div>

        {/* Dual Branch Cards Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {BRANCHES.map((branch, index) => (
            <motion.div
              key={branch.location}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              className="bg-white rounded-2xl overflow-hidden shadow-xl border border-primary/5 flex flex-col justify-between"
            >
              {/* Interactive Map Block */}
              <div className="relative h-64 md:h-80 w-full overflow-hidden bg-[#e5e3df]">
                <iframe
                  title={`${branch.name} Map`}
                  src={branch.mapEmbedUrl}
                  className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-700"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                
                {/* Floating Map Pin Badge */}
                <div className="absolute bottom-4 left-4 bg-primary text-accent text-[10px] font-sans font-bold uppercase tracking-widest py-2 px-4 rounded-full border border-accent/20 shadow-lg flex items-center gap-1.5 backdrop-blur-md">
                  <MapPin className="w-3.5 h-3.5 fill-accent text-primary" />
                  {branch.location}, Karnataka
                </div>
              </div>

              {/* Branch Information */}
              <div className="p-8 md:p-10 text-left flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="font-serif font-bold text-xl md:text-2xl text-primary mb-6 flex items-center justify-between">
                    {branch.name}
                    <span className="text-xs font-sans text-accent tracking-widest uppercase font-semibold border border-accent/20 px-2.5 py-0.5 rounded">
                      {index === 0 ? "Head Office" : "Highway Side"}
                    </span>
                  </h3>

                  <div className="space-y-4 mb-8">
                    {/* Address Detail */}
                    <div className="flex items-start gap-3.5">
                      <div className="p-2 rounded-full bg-brand-bg text-primary shrink-0">
                        <MapPin className="w-4 h-4 text-accent" />
                      </div>
                      <div className="flex-grow">
                        <p className="font-sans text-xs md:text-sm text-text-dark font-medium leading-relaxed">
                          {branch.address}
                        </p>
                        <button
                          onClick={() => copyAddress(branch.address, branch.location)}
                          className="mt-1 flex items-center gap-1.5 text-[10px] font-sans font-bold text-accent hover:text-primary transition-colors uppercase tracking-wider focus:outline-none cursor-pointer"
                        >
                          {copiedId === branch.location ? (
                            <>
                              <Check className="w-3 h-3 text-green-600" />
                              Address Copied!
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              Copy Full Address
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Contact Detail */}
                    <div className="flex items-center gap-3.5">
                      <div className="p-2 rounded-full bg-brand-bg text-primary shrink-0">
                        <Phone className="w-4 h-4 text-accent" />
                      </div>
                      <a
                        href={`tel:${branch.phone.replace(/\s+/g, "")}`}
                        className="font-sans text-xs md:text-sm text-text-dark font-semibold hover:text-accent transition-colors"
                      >
                        {branch.phone}
                      </a>
                    </div>

                    {/* Timing Detail */}
                    <div className="flex items-center gap-3.5">
                      <div className="p-2 rounded-full bg-brand-bg text-primary shrink-0">
                        <Clock className="w-4 h-4 text-accent" />
                      </div>
                      <p className="font-sans text-xs md:text-sm text-text-dark">
                        {branch.hours}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Branch CTAs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-primary/5">
                  <a
                    href={`tel:${branch.phone.replace(/\s+/g, "")}`}
                    className="w-full bg-primary hover:bg-accent hover:text-primary text-brand-bg text-xs font-bold uppercase tracking-widest py-3.5 rounded-full flex items-center justify-center gap-2 transition-all duration-300 shadow-md cursor-pointer border border-transparent"
                  >
                    <Phone className="w-4 h-4" />
                    Call Branch Now
                  </a>

                  <a
                    href={branch.directionUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full border border-primary/20 hover:border-accent hover:text-accent text-primary text-xs font-bold uppercase tracking-widest py-3.5 rounded-full flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer bg-transparent"
                  >
                    <Compass className="w-4 h-4 text-accent" />
                    Get Directions
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
