"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Dumbbell, ShieldCheck, Heart, Coffee, Shield } from "lucide-react";

const zones = [
  {
    name: "Strength & Free Weights Zone",
    image: "/images/equipment-chest.jpg",
    desc: "Equipped with biomechanically precise specialty plate-loaded machines (Hammer Strength style), heavy-duty power racks, and standard free dumbbells up to 50kg. Fully rubberized shock-absorbing flooring ensures maximum safety and stability.",
    specs: ["Dumbbells up to 50kg", "Plate-Loaded Pec Dec Flyes", "Cable Crossovers & Lat Pulldowns", "Adjustable Olympic Benches"],
    icon: Dumbbell,
  },
  {
    name: "Leg & Functional Core Arena",
    image: "/images/equipment-leg.jpg",
    desc: "A dedicated zone featuring heavy-duty linear leg presses, squat cages, leg extensions, and lying hamstring curls. Includes specialized functional fitness floor space for kettlebells, battle ropes, and dynamic core training.",
    specs: ["Linear Leg Press Machine", "Deep Squat Power Racks", "HAM-string Curl & Extensions", "Rotational Core Platforms"],
    icon: Shield,
  },
  {
    name: "Reception Desk & Supplement Lounge",
    image: "/images/reception.jpg",
    desc: "Our high-end welcome desk features friendly staff ready to check you in and assist with locker allocations. The lounge area has nutritional refreshments and pre/post-workout shake options to maximize your recovery.",
    specs: ["Digital Member Scan-In", "Supplement & Protein Bar", "Comfortable Lounge Seating", "Air-Conditioned Waiting Zone"],
    icon: Coffee,
  },
];

export default function FacilitiesPage() {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* HERO HEADER */}
      <section className="relative py-20 bg-[#050505] border-b border-white/5 overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-neon-blue/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight mb-4">
            OUR <span className="neon-gradient-text">FACILITIES</span>
          </h1>
          <p className="max-w-xl mx-auto text-gray-400 font-light text-sm sm:text-base leading-relaxed">
            Take a look inside DHA Karachi's premium training ecosystem. Engineered for athletic performance and absolute structural recovery.
          </p>
        </div>
      </section>

      {/* ZONES DETAIL */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-28">
            {zones.map((zone, idx) => {
              const Icon = zone.icon;
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={idx}
                  className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-16 ${
                    isEven ? "" : "lg:flex-row-reverse"
                  }`}
                >
                  {/* Left: Image */}
                  <div className="w-full lg:w-6/12">
                    <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden border border-white/5 bg-[#0a0a0a] group">
                      <Image
                        src={zone.image}
                        alt={zone.name}
                        fill
                        className="object-cover transition-transform duration-750 group-hover:scale-105"
                        sizes="(max-w-768px) 100vw, 50vw"
                        priority={idx === 0}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                    </div>
                  </div>

                  {/* Right: Copy */}
                  <div className="w-full lg:w-6/12 space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-neon-blue/10 border border-neon-blue/20 flex items-center justify-center text-neon-blue">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-wide text-white">
                        {zone.name}
                      </h2>
                    </div>

                    <p className="text-gray-400 font-light text-sm sm:text-base leading-relaxed">
                      {zone.desc}
                    </p>

                    <div>
                      <span className="block text-xs uppercase tracking-wider text-gray-500 mb-3 font-bold">
                        Key Equipment & Specs
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {zone.specs.map((spec, sIdx) => (
                          <div key={sIdx} className="flex items-center gap-2 text-xs font-light text-gray-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-neon-blue"></span>
                            <span>{spec}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* AMENITIES SECTION */}
      <section className="py-24 bg-[#050505] border-t border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-neon-blue mb-3">
              Standard Perks
            </h2>
            <p className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight">
              LUXURY AMENITIES
            </p>
            <div className="w-16 h-1 bg-gradient-to-r from-neon-blue to-neon-indigo mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Air Conditioning",
                desc: "High-volume cooling units keep the temp locked at a crisp 20°C for optimal training environment.",
                icon: ShieldCheck,
              },
              {
                title: "Digital Lockers",
                desc: "Safe, secure digital lockers located in clean changing rooms. Leave your belongings with peace of mind.",
                icon: Shield,
              },
              {
                title: "Nutrition Lounge",
                desc: "Pick up fresh pre-workout espressos or whey protein shakes directly from the reception team.",
                icon: Coffee,
              },
            ].map((amenity, idx) => {
              const Icon = amenity.icon;
              return (
                <div key={idx} className="glass-card rounded-2xl p-8 border border-white/5 text-center">
                  <div className="w-12 h-12 rounded-xl bg-neon-blue/10 border border-neon-blue/20 flex items-center justify-center text-neon-blue mx-auto mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-white text-lg font-bold uppercase tracking-wider mb-3">
                    {amenity.title}
                  </h3>
                  <p className="text-gray-400 text-sm font-light leading-relaxed">
                    {amenity.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
