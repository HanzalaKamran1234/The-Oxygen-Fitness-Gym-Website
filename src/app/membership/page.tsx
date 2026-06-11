"use client";

import React, { useState } from "react";
import { Check, X, Shield, Star, Award, Zap } from "lucide-react";

const plans = [
  {
    name: "Silver Pass",
    period: "Monthly",
    price: "PKR 10,000",
    desc: "Perfect for self-directed lifters looking for premium equipment access.",
    popular: false,
    features: [
      "Full Access to Strength & Cardio Zones",
      "Locker Room & Shower Access",
      "Complimentary Wi-Fi & Lounge Access",
      "Standard Gym Timing Access",
      "1 Initial Fitness Orientation Session",
    ],
    cta: "Select Silver Pass",
  },
  {
    name: "Gold Tier",
    period: "Quarterly",
    price: "PKR 27,000",
    desc: "Our most popular tier. Ideal for consistent training and tracking.",
    popular: true,
    features: [
      "Full Access to Strength & Cardio Zones",
      "Locker Room & Shower Access",
      "Complimentary Wi-Fi & Lounge Access",
      "Unlimited Timing Access",
      "2 Personal Training Sessions Included",
      "Inbody Body Composition Analysis (Quarterly)",
      "10% Discount on Oxygen Merchandise",
    ],
    cta: "Select Gold Tier",
  },
  {
    name: "Oxygen Platinum",
    period: "Annual",
    price: "PKR 75,000",
    desc: "The ultimate commitment. Full customization, tracking, and guest passes.",
    popular: false,
    features: [
      "Full Access to Strength & Cardio Zones",
      "Locker Room & Shower Access",
      "Complimentary Wi-Fi & Lounge Access",
      "VIP Dedicated Lockers",
      "5 Personal Training Sessions Included",
      "Monthly Inbody Body Composition Tracking",
      "Custom Macro Nutritional Guide",
      "12 Guest Passes Per Year",
      "15% Discount on Oxygen Merchandise",
    ],
    cta: "Select Oxygen Platinum",
  },
];

const featuresComparison = [
  { name: "Sparsely populated peak hours", silver: true, gold: true, platinum: true },
  { name: "Full strength & cardio equipment access", silver: true, gold: true, platinum: true },
  { name: "Air-conditioned locker rooms & showers", silver: true, gold: true, platinum: true },
  { name: "Certified floor trainer assistance", silver: true, gold: true, platinum: true },
  { name: "Orientation session", silver: "1 Session", gold: "2 Sessions", platinum: "5 Sessions" },
  { name: "VIP Locker rental", silver: false, gold: false, platinum: true },
  { name: "Inbody analysis & tracking", silver: false, gold: "Quarterly", platinum: "Monthly" },
  { name: "Customized nutrition & macro outline", silver: false, gold: false, platinum: true },
  { name: "Annual Guest passes", silver: false, gold: false, platinum: "12 Passes" },
  { name: "Merchandise discount", silver: false, gold: "10%", platinum: "15%" },
];

export default function MembershipPage() {
  const [inquiryStatus, setInquiryStatus] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInquiryStatus(true);
    setTimeout(() => {
      setInquiryStatus(false);
      alert("Inquiry successfully submitted! Our manager will call you shortly.");
    }, 1500);
  };

  return (
    <div className="bg-black text-white min-h-screen">
      {/* HERO HEADER */}
      <section className="relative py-20 bg-[#050505] border-b border-white/5 overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-neon-blue/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight mb-4">
            MEMBERSHIP <span className="neon-gradient-text">PLANS</span>
          </h1>
          <p className="max-w-xl mx-auto text-gray-400 font-light text-sm sm:text-base leading-relaxed">
            Choose a plan structured around your commitment. No hidden fees. Just elite training in Karachi's premium environment.
          </p>
        </div>
      </section>

      {/* PRICING CARDS */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {plans.map((p, idx) => (
              <div
                key={idx}
                className={`glass-card rounded-3xl p-8 sm:p-10 border flex flex-col justify-between relative ${
                  p.popular
                    ? "border-neon-blue shadow-[0_0_30px_rgba(0,240,255,0.06)] scale-100 lg:scale-[1.03]"
                    : "border-white/5"
                }`}
              >
                {p.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-neon-blue text-black font-extrabold text-[10px] uppercase tracking-widest px-4 py-1.5 rounded-full shadow-[0_0_15px_rgba(0,240,255,0.4)]">
                    Most Popular
                  </span>
                )}

                <div>
                  <div className="mb-6">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-2">
                      {p.period} Commitment
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-wide">
                      {p.name}
                    </h2>
                    <p className="text-gray-400 text-xs font-light mt-2 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>

                  <div className="py-6 border-t border-b border-white/5 mb-8">
                    <span className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                      {p.price}
                    </span>
                    <span className="text-xs text-gray-500 uppercase font-semibold tracking-wider ml-2">
                      / Pack
                    </span>
                  </div>

                  <ul className="space-y-4 mb-10">
                    {p.features.map((f, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3 text-xs font-light text-gray-300">
                        <Check className="w-4 h-4 text-neon-blue shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#inquiry"
                  className={`w-full text-center font-bold py-4 rounded-xl text-xs uppercase tracking-wider transition-all duration-300 block ${
                    p.popular
                      ? "bg-gradient-to-r from-neon-blue to-neon-indigo text-white shadow-[0_0_15px_rgba(0,240,255,0.3)] hover:shadow-[0_0_25px_rgba(0,240,255,0.5)]"
                      : "bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-neon-blue"
                  }`}
                >
                  {p.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DETAILED COMPARISON TABLE */}
      <section className="py-24 bg-[#050505] border-t border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-neon-blue mb-3">
              Transparency
            </h2>
            <p className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight">
              FEATURES COMPARISON
            </p>
            <div className="w-16 h-1 bg-gradient-to-r from-neon-blue to-neon-indigo mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/5">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-white/5 border-b border-white/10 text-xs font-bold uppercase tracking-wider text-white">
                  <th className="p-6">Core Benefit</th>
                  <th className="p-6 text-center">Silver Pass</th>
                  <th className="p-6 text-center">Gold Tier</th>
                  <th className="p-6 text-center">Oxygen Platinum</th>
                </tr>
              </thead>
              <tbody className="text-sm font-light text-gray-400 divide-y divide-white/5">
                {featuresComparison.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.01] transition-colors">
                    <td className="p-6 text-white font-medium">{row.name}</td>
                    
                    {/* Silver Col */}
                    <td className="p-6 text-center">
                      {typeof row.silver === "boolean" ? (
                        row.silver ? (
                          <Check className="w-5 h-5 text-neon-blue mx-auto" />
                        ) : (
                          <X className="w-4.5 h-4.5 text-gray-700 mx-auto" />
                        )
                      ) : (
                        <span className="text-xs font-semibold text-gray-300">{row.silver}</span>
                      )}
                    </td>

                    {/* Gold Col */}
                    <td className="p-6 text-center">
                      {typeof row.gold === "boolean" ? (
                        row.gold ? (
                          <Check className="w-5 h-5 text-neon-blue mx-auto" />
                        ) : (
                          <X className="w-4.5 h-4.5 text-gray-700 mx-auto" />
                        )
                      ) : (
                        <span className="text-xs font-semibold text-neon-blue">{row.gold}</span>
                      )}
                    </td>

                    {/* Platinum Col */}
                    <td className="p-6 text-center">
                      {typeof row.platinum === "boolean" ? (
                        row.platinum ? (
                          <Check className="w-5 h-5 text-neon-blue mx-auto" />
                        ) : (
                          <X className="w-4.5 h-4.5 text-gray-700 mx-auto" />
                        )
                      ) : (
                        <span className="text-xs font-extrabold text-white">{row.platinum}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* LEAD INQUIRY FORM */}
      <section id="inquiry" className="py-24 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-neon-blue/5 rounded-full blur-[160px] pointer-events-none"></div>

        <div className="max-w-3xl mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-4xl font-black uppercase text-white tracking-tight">
              MEMBERSHIP INQUIRY
            </h3>
            <p className="text-gray-400 font-light text-sm mt-3">
              Fill out the form below, and our relations officer will contact you within 2 hours with registration dates, guest passes, and payment details.
            </p>
          </div>

          <div className="glass-card rounded-3xl p-8 sm:p-10 border border-white/5">
            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-500 font-semibold mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter name"
                    className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-neon-blue focus:outline-none rounded-xl px-4 py-3.5 text-sm font-light text-white transition duration-300"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-500 font-semibold mb-2">
                    WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +92 344 2522206"
                    className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-neon-blue focus:outline-none rounded-xl px-4 py-3.5 text-sm font-light text-white transition duration-300"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-500 font-semibold mb-2">
                    Select Plan
                  </label>
                  <select
                    required
                    className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-neon-blue focus:outline-none rounded-xl px-4 py-3.5 text-sm font-light text-white transition duration-300"
                  >
                    <option value="silver" className="bg-black">Silver Pass (Monthly)</option>
                    <option value="gold" className="bg-black">Gold Tier (Quarterly)</option>
                    <option value="platinum" className="bg-black">Oxygen Platinum (Annual)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-500 font-semibold mb-2">
                    Primary Goal
                  </label>
                  <select
                    required
                    className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-neon-blue focus:outline-none rounded-xl px-4 py-3.5 text-sm font-light text-white transition duration-300"
                  >
                    <option value="loss" className="bg-black">Fat Loss & Conditioning</option>
                    <option value="gain" className="bg-black">Muscle Mass (Bulking)</option>
                    <option value="power" className="bg-black">Strength / Powerlifting</option>
                    <option value="other" className="bg-black">General Health & Mobility</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-500 font-semibold mb-2">
                  Special Notes / Injury History
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us if you have any past injuries, or specific requests..."
                  className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-neon-blue focus:outline-none rounded-xl px-4 py-3.5 text-sm font-light text-white transition duration-300 resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={inquiryStatus}
                className="w-full bg-gradient-to-r from-neon-blue to-neon-indigo text-white font-bold py-4 rounded-xl text-xs uppercase tracking-wider shadow-[0_0_15px_rgba(0,240,255,0.3)] hover:shadow-[0_0_25px_rgba(0,240,255,0.5)] transition duration-500 cursor-pointer disabled:opacity-50"
              >
                {inquiryStatus ? "Submitting..." : "Submit Inquiry Details"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
