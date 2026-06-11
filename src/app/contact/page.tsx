"use client";

import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, AlertCircle } from "lucide-react";

export default function ContactPage() {
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");
    setTimeout(() => {
      setFormStatus("success");
    }, 1500);
  };

  const whatsappUrl =
    "https://wa.me/923442522206?text=Hi!%20I%2520am%20interested%20in%20joining%20The%20Oxygen%20Fitness%20Gym.%20Could%20you%20please%2520share%20details?";

  return (
    <div className="bg-black text-white min-h-screen">
      {/* HERO HEADER */}
      <section className="relative py-20 bg-[#050505] border-b border-white/5 overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-neon-blue/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight mb-4">
            CONTACT <span className="neon-gradient-text">US</span>
          </h1>
          <p className="max-w-xl mx-auto text-gray-400 font-light text-sm sm:text-base leading-relaxed">
            Have a question about memberships or personal coaching? Reach out via form, call, or directly via WhatsApp.
          </p>
        </div>
      </section>

      {/* CONTACT INFORMATION & FORM */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            {/* Left: Contact Info */}
            <div className="lg:col-span-5 space-y-10">
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-neon-blue">
                  Find Us
                </span>
                <h2 className="text-3xl font-black uppercase text-white tracking-wide">
                  OXYGEN LOCATION & DETAILS
                </h2>
                <p className="text-gray-400 font-light text-sm leading-relaxed">
                  Located in the premium Stadium Commercial Area in DHA Phase 5, Karachi. Easy road access, plenty of parking space, and state-of-the-art facility structure.
                </p>
              </div>

              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-neon-blue shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-white text-xs uppercase font-extrabold tracking-wider mb-1">
                      Gym Address
                    </span>
                    <span className="text-sm font-light text-gray-400 leading-relaxed block">
                      42C, 1st Floor, Stadium Lane, 03 Khayaban-e-Mujahid, Stadium Commercial Area, DHA Karachi, Pakistan
                    </span>
                  </div>
                </div>

                {/* Call */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-neon-blue shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-white text-xs uppercase font-extrabold tracking-wider mb-1">
                      Call / Contact Number
                    </span>
                    <a
                      href="tel:+923442522206"
                      className="text-sm font-medium text-gray-300 hover:text-neon-blue transition-colors block"
                    >
                      +92 344 2522206
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-neon-blue shrink-0 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-white text-xs uppercase font-extrabold tracking-wider mb-1">
                      Email Address
                    </span>
                    <a
                      href="mailto:info@oxygenfitness.pk"
                      className="text-sm font-medium text-gray-300 hover:text-neon-blue transition-colors block"
                    >
                      info@oxygenfitness.pk
                    </a>
                  </div>
                </div>

                {/* Timing */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-neon-blue shrink-0 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-white text-xs uppercase font-extrabold tracking-wider mb-1">
                      Operating Hours
                    </span>
                    <span className="text-sm font-light text-gray-400 leading-relaxed block">
                      Monday - Saturday: 6:00 AM – 11:00 PM <br />
                      Sunday: 11:00 AM – 6:00 PM
                    </span>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp CTA Button */}
              <div className="pt-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold px-8 py-4 rounded-xl text-xs uppercase tracking-wider shadow-[0_0_15px_rgba(37,211,102,0.3)] transition-all duration-300"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <span>Start WhatsApp Chat</span>
                </a>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="lg:col-span-7">
              <div className="glass-card rounded-3xl p-8 sm:p-10 border border-white/5">
                <h3 className="text-white text-xl font-bold uppercase tracking-wider mb-6">
                  Send A Direct Message
                </h3>

                {formStatus === "success" ? (
                  <div className="text-center py-12 space-y-4">
                    <div className="w-12 h-12 rounded-full bg-neon-blue/15 border border-neon-blue/30 flex items-center justify-center text-neon-blue mx-auto mb-4">
                      <Send className="w-5 h-5 animate-pulse" />
                    </div>
                    <h4 className="text-white font-bold text-lg uppercase">Message Sent Successfully!</h4>
                    <p className="text-gray-400 text-sm font-light leading-relaxed max-w-sm mx-auto">
                      Thank you for contacting Oxygen Gym. Our floor manager will reach out via Phone / WhatsApp within 2 hours.
                    </p>
                    <button
                      onClick={() => setFormStatus("idle")}
                      className="text-xs font-semibold text-neon-blue hover:text-white uppercase tracking-wider mt-4"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-gray-500 font-semibold mb-2">
                          Your Name
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Hammad Siddiqui"
                          className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-neon-blue focus:outline-none rounded-xl px-4 py-3.5 text-sm font-light text-white transition duration-300"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-gray-500 font-semibold mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="e.g. hammad@domain.com"
                          className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-neon-blue focus:outline-none rounded-xl px-4 py-3.5 text-sm font-light text-white transition duration-300"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-gray-500 font-semibold mb-2">
                        WhatsApp / Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. +92 344 2522206"
                        className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-neon-blue focus:outline-none rounded-xl px-4 py-3.5 text-sm font-light text-white transition duration-300"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-gray-500 font-semibold mb-2">
                        Message Content
                      </label>
                      <textarea
                        rows={5}
                        required
                        placeholder="Write your message here, including any membership details or personal training questions..."
                        className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-neon-blue focus:outline-none rounded-xl px-4 py-3.5 text-sm font-light text-white transition duration-300 resize-none"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      disabled={formStatus === "submitting"}
                      className="w-full bg-gradient-to-r from-neon-blue to-neon-indigo text-white font-bold py-4 rounded-xl text-xs uppercase tracking-wider shadow-[0_0_15px_rgba(0,240,255,0.3)] hover:shadow-[0_0_25px_rgba(0,240,255,0.5)] transition duration-500 cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {formStatus === "submitting" ? (
                        <span>Submitting...</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE GOOGLE MAPS SECTION */}
      <section className="relative h-[450px] border-t border-white/5 bg-[#050505] overflow-hidden">
        {/* Dark style applied via tailwind filters */}
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3621.5794833299295!2d67.06733221500366!3d24.81057428407865!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33c5e8869c9b1%3A0xe54d8fbbe7ba6bfb!2sKhayaban-e-Mujahid%2C%20DHA%20Karachi!5e0!3m2!1sen!2spk!4v1655000000000!5m2!1sen!2spk"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full filter invert-[90%] hue-rotate-[180deg] brightness-[90%] contrast-[95%] opacity-85 hover:opacity-100 transition-opacity duration-300"
        ></iframe>
      </section>
    </div>
  );
}
