import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Phone, 
  MapPin, 
  Clock, 
  Mail, 
  MessageSquare, 
  Sparkles,
  Calendar,
  Users,
  CheckCircle,
  ArrowRight
} from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    branch: "Kundapura Head Branch",
    guests: "4 People",
    date: "",
    time: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct rich text for WhatsApp message redirection
    const whatsAppText = `Hello Sri Chakreshwari Family Restaurant! I would like to request a table reservation. Here are my details:
- *Name*: ${formData.name}
- *Contact*: ${formData.phone}
- *Preferred Branch*: ${formData.branch}
- *Table Size*: ${formData.guests}
- *Date & Time*: ${formData.date} at ${formData.time}
- *Special Request*: ${formData.message || "None"}`;

    const encodedText = encodeURIComponent(whatsAppText);
    
    // Open WhatsApp in a new tab
    window.open(`https://wa.me/918254230987?text=${encodedText}`, "_blank");
    
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      phone: "",
      branch: "Kundapura Head Branch",
      guests: "4 People",
      date: "",
      time: "",
      message: ""
    });
    setSubmitted(false);
  };

  return (
    <section id="contact" className="py-24 bg-brand-bg relative overflow-hidden">
      {/* Visual leaf and gold patterns */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/10 bg-white mb-4 shadow-sm">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-[10px] md:text-xs font-sans tracking-widest font-bold text-primary uppercase">
                Connect With Us
              </span>
            </div>

            <h2 className="font-serif text-3xl md:text-5xl font-semibold tracking-tight text-primary mb-6 leading-tight">
              We Would Love To <span className="italic text-accent">Host You</span>
            </h2>

            <p className="font-sans text-sm md:text-base text-text-muted leading-relaxed mb-10">
              Planning a family luncheon, a grand birthday celebration, or a traveler's pit stop on the national highway? Drop us a message, reserve a table, or call us directly. Our teams are fully prepared to assist you.
            </p>

            {/* Timings & Logistics */}
            <div className="space-y-6 w-full">
              {/* Timing */}
              <div className="flex gap-4 p-5 rounded-xl bg-white border border-primary/5 shadow-sm">
                <div className="w-10 h-10 rounded-full bg-brand-bg text-primary flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-base text-primary mb-1">
                    Kitchen Timings
                  </h4>
                  <p className="font-sans text-xs md:text-sm text-text-muted leading-relaxed">
                    Open Daily: 7:00 AM - 10:30 PM <br />
                    Breakfast (7 AM - 11 AM) | Meals & Dinner (11:30 AM - 10:30 PM)
                  </p>
                </div>
              </div>

              {/* Direct Hotlines */}
              <div className="flex gap-4 p-5 rounded-xl bg-white border border-primary/5 shadow-sm">
                <div className="w-10 h-10 rounded-full bg-brand-bg text-primary flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-base text-primary mb-1">
                    Direct branch Hotlines
                  </h4>
                  <p className="font-sans text-xs md:text-sm text-text-dark font-semibold">
                    Kundapura Head Office: <a href="tel:+918254230987" className="hover:text-accent transition-colors">+91 8254 230987</a> <br />
                    Hemmady Highway: <a href="tel:+918254287654" className="hover:text-accent transition-colors">+91 8254 287654</a>
                  </p>
                </div>
              </div>

              {/* Support Email */}
              <div className="flex gap-4 p-5 rounded-xl bg-white border border-primary/5 shadow-sm">
                <div className="w-10 h-10 rounded-full bg-brand-bg text-primary flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-base text-primary mb-1">
                    Corporate Email
                  </h4>
                  <p className="font-sans text-xs md:text-sm text-text-muted">
                    <a href="mailto:contact@srichakreshwari.com" className="hover:text-accent transition-colors font-medium text-text-dark">
                      contact@srichakreshwari.com
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Table Inquiry Form / Booking */}
          <div className="lg:col-span-7 w-full">
            <div className="bg-white rounded-2xl p-8 md:p-10 shadow-xl border border-primary/5 text-left relative">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="booking-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="border-b border-primary/10 pb-4 mb-2">
                      <h3 className="font-serif font-bold text-xl text-primary flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-accent" />
                        Inquire Table / Private Gathering
                      </h3>
                      <p className="text-xs text-text-muted font-sans mt-1">
                        Fill in your requests. Form submission will open WhatsApp to instantly finalize with our managers.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name input */}
                      <div className="flex flex-col items-start gap-1.5">
                        <label className="text-xs font-sans font-bold text-primary uppercase tracking-wider">
                          Your Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="e.g. Yashodhara Shetty"
                          className="w-full bg-brand-bg/60 border border-primary/10 rounded-lg py-3 px-4 text-xs md:text-sm font-sans text-primary focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent transition-all placeholder:text-text-muted/50"
                        />
                      </div>

                      {/* Phone input */}
                      <div className="flex flex-col items-start gap-1.5">
                        <label className="text-xs font-sans font-bold text-primary uppercase tracking-wider">
                          Mobile Number *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="e.g. +91 98765 43210"
                          className="w-full bg-brand-bg/60 border border-primary/10 rounded-lg py-3 px-4 text-xs md:text-sm font-sans text-primary focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent transition-all placeholder:text-text-muted/50"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Branch select */}
                      <div className="flex flex-col items-start gap-1.5">
                        <label className="text-xs font-sans font-bold text-primary uppercase tracking-wider">
                          Select Branch *
                        </label>
                        <select
                          name="branch"
                          value={formData.branch}
                          onChange={handleChange}
                          className="w-full bg-brand-bg/60 border border-primary/10 rounded-lg py-3 px-4 text-xs md:text-sm font-sans text-primary focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent transition-all"
                        >
                          <option value="Kundapura Head Branch">Kundapura Branch</option>
                          <option value="Hemmady Highway Branch">Hemmady Highway Branch</option>
                        </select>
                      </div>

                      {/* Guests select */}
                      <div className="flex flex-col items-start gap-1.5">
                        <label className="text-xs font-sans font-bold text-primary uppercase tracking-wider">
                          Number of Guests *
                        </label>
                        <select
                          name="guests"
                          value={formData.guests}
                          onChange={handleChange}
                          className="w-full bg-brand-bg/60 border border-primary/10 rounded-lg py-3 px-4 text-xs md:text-sm font-sans text-primary focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent transition-all"
                        >
                          <option value="1-2 People">1 - 2 Guests</option>
                          <option value="3-4 People">3 - 4 Guests</option>
                          <option value="5-8 People">5 - 8 Guests</option>
                          <option value="9-15 People">9 - 15 Guests (Gathering)</option>
                          <option value="15+ People">15+ Guests (Party Hall)</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Date input */}
                      <div className="flex flex-col items-start gap-1.5">
                        <label className="text-xs font-sans font-bold text-primary uppercase tracking-wider">
                          Preferred Date *
                        </label>
                        <input
                          type="date"
                          name="date"
                          required
                          value={formData.date}
                          onChange={handleChange}
                          className="w-full bg-brand-bg/60 border border-primary/10 rounded-lg py-3 px-4 text-xs md:text-sm font-sans text-primary focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent transition-all"
                        />
                      </div>

                      {/* Time input */}
                      <div className="flex flex-col items-start gap-1.5">
                        <label className="text-xs font-sans font-bold text-primary uppercase tracking-wider">
                          Preferred Time *
                        </label>
                        <input
                          type="time"
                          name="time"
                          required
                          value={formData.time}
                          onChange={handleChange}
                          className="w-full bg-brand-bg/60 border border-primary/10 rounded-lg py-3 px-4 text-xs md:text-sm font-sans text-primary focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent transition-all"
                        />
                      </div>
                    </div>

                    {/* Special note */}
                    <div className="flex flex-col items-start gap-1.5">
                      <label className="text-xs font-sans font-bold text-primary uppercase tracking-wider">
                        Special Requests or Preferences (Optional)
                      </label>
                      <textarea
                        name="message"
                        rows={3}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="e.g. Birthday decoration, soft seating near garden, high chairs for toddlers..."
                        className="w-full bg-brand-bg/60 border border-primary/10 rounded-lg py-3 px-4 text-xs md:text-sm font-sans text-primary focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent transition-all resize-none placeholder:text-text-muted/50"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full bg-gold-gradient hover:shadow-[0_10px_25px_-5px_rgba(201,162,39,0.4)] text-primary font-bold text-xs uppercase tracking-widest py-4 rounded-full flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer"
                    >
                      <span>Submit Inquiry on WhatsApp</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-card"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-12 px-6 text-center flex flex-col items-center justify-center gap-6"
                  >
                    <CheckCircle className="w-16 h-16 text-green-600 animate-bounce" />
                    <div>
                      <h3 className="font-serif font-bold text-2xl text-primary mb-2">
                        Inquiry Submitted Successfully!
                      </h3>
                      <p className="font-sans text-sm text-text-muted leading-relaxed max-w-md">
                        We have triggered WhatsApp to send your booking coordinates directly to our reservation desk. If WhatsApp didn't open automatically, please click below.
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center mt-4">
                      <button
                        onClick={handleSubmit}
                        className="w-full sm:w-auto bg-primary text-accent hover:bg-accent hover:text-primary font-bold text-xs uppercase tracking-widest py-3 px-6 rounded-full flex items-center justify-center gap-2 transition-colors cursor-pointer border border-transparent"
                      >
                        <MessageSquare className="w-4 h-4 fill-current" />
                        Re-open WhatsApp
                      </button>

                      <button
                        onClick={handleReset}
                        className="w-full sm:w-auto border border-primary/20 hover:border-accent text-primary text-xs font-bold uppercase tracking-widest py-3 px-6 rounded-full flex items-center justify-center transition-colors cursor-pointer"
                      >
                        Book another Table
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
