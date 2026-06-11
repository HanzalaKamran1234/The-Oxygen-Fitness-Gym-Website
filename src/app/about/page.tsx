"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShieldAlert, Award, Compass, Eye, HeartHandshake, CheckCircle } from "lucide-react";

const milestones = [
  {
    year: "2018",
    title: "The Vision",
    desc: "A group of elite strength coaches and trainers envisioned a premium space in Karachi that prioritized biomechanics and scientific training over standard generic gym environments.",
  },
  {
    year: "2020",
    title: "The Launch",
    desc: "The Oxygen Fitness Gym officially opened its doors at 42C, 1st Floor, Stadium Lane, DHA Karachi, featuring premium imported heavy-duty machines and specialized platforms.",
  },
  {
    year: "2022",
    title: "Elite Upgrades",
    desc: "We expanded our weight room and introduced specialized target training machines, plate-loaded leg presses, and custom nutrition consult modules.",
  },
  {
    year: "2026",
    title: "DHA's Top Fitness Landmark",
    desc: "Now with over 2,500+ successful transformations, a 4.7-star rating, and 55+ reviews, Oxygen is Karachi's premier destination for high-end coaching and luxury fitness.",
  },
];

export default function AboutPage() {
  return (
    <div className="relative bg-black text-white min-h-screen">
      {/* 1. HERO HEADER */}
      <section className="relative py-20 bg-[#050505] border-b border-white/5 overflow-hidden">
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-neon-blue/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-6xl font-black uppercase tracking-tight mb-4"
          >
            OUR <span className="neon-gradient-text">STORY</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-xl mx-auto text-gray-400 font-light text-sm sm:text-base leading-relaxed"
          >
            Oxygen was built with one goal: to create a premium, high-intensity training ecosystem where elite equipment meets professional coaching.
          </motion.p>
        </div>
      </section>

      {/* 2. BRAND STORY & PHILOSOPHY */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left: Photos */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/5">
                <Image
                  src="/images/equipment-chest.jpg"
                  alt="Oxygen Strength Gym"
                  fill
                  className="object-cover"
                  sizes="(max-w-768px) 50vw, 25vw"
                />
              </div>
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/5 translate-y-8">
                <Image
                  src="/images/reception.jpg"
                  alt="Oxygen Reception Area"
                  fill
                  className="object-cover"
                  sizes="(max-w-768px) 50vw, 25vw"
                />
              </div>
            </div>

            {/* Right: Narrative */}
            <div className="lg:col-span-6 space-y-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-neon-blue">
                  About Oxygen Gym
                </span>
                <h2 className="text-3xl sm:text-4xl font-black uppercase text-white mt-2">
                  THE ELITE DIFFERENCE
                </h2>
              </div>

              <div className="space-y-6 text-sm font-light text-gray-400 leading-relaxed">
                <p>
                  At The Oxygen Fitness Gym, we reject the average. We believe that proper physical transformation requires more than just gym access; it demands the right biomechanical environment, focused instruction, and a highly motivational space.
                </p>
                <p>
                  Located in the heart of Stadium Commercial Area, DHA Karachi, our facility is engineered for performance. We house plate-loaded specialty hammer strengths, heavy dumbbells, and high-performance cardio tracks to serve competitive lifters, corporate executives, and fitness newcomers alike.
                </p>
                <p>
                  Every trainer at Oxygen is certified under global standards (NASM, ISSA, ACE) and is trained in progressive load planning, biomechanical posture analysis, and functional metabolic mapping.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
                <div>
                  <span className="block text-2xl font-black text-white">100%</span>
                  <span className="text-xs text-gray-500 uppercase tracking-wide">Pristine Hygiene</span>
                </div>
                <div>
                  <span className="block text-2xl font-black text-white">Imported</span>
                  <span className="text-xs text-gray-500 uppercase tracking-wide">Heavy Machinery</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MISSION, VISION & PHILOSOPHY */}
      <section className="py-24 bg-[#050505] relative border-t border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Mission */}
            <div className="glass-card rounded-2xl p-8 border border-white/5">
              <div className="w-12 h-12 rounded-xl bg-neon-blue/10 border border-neon-blue/20 flex items-center justify-center text-neon-blue mb-6">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-white text-lg font-bold uppercase tracking-wider mb-4">
                Our Mission
              </h3>
              <p className="text-gray-400 text-sm font-light leading-relaxed">
                To empower members through scientifically backed strength coaching, high-end equipment access, and accountability models that drive real, measurable physical transformations.
              </p>
            </div>

            {/* Vision */}
            <div className="glass-card rounded-2xl p-8 border border-white/5">
              <div className="w-12 h-12 rounded-xl bg-neon-blue/10 border border-neon-blue/20 flex items-center justify-center text-neon-blue mb-6">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-white text-lg font-bold uppercase tracking-wider mb-4">
                Our Vision
              </h3>
              <p className="text-gray-400 text-sm font-light leading-relaxed">
                To be Karachi's benchmark luxury gym, recognized for setting high standards in professional personal coaching, clean training facilities, and results-based athlete prep.
              </p>
            </div>

            {/* Philosophy */}
            <div className="glass-card rounded-2xl p-8 border border-white/5">
              <div className="w-12 h-12 rounded-xl bg-neon-blue/10 border border-neon-blue/20 flex items-center justify-center text-neon-blue mb-6">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="text-white text-lg font-bold uppercase tracking-wider mb-4">
                Our Philosophy
              </h3>
              <p className="text-gray-400 text-sm font-light leading-relaxed">
                We focus on progressive overload, joint alignment, and metabolic conditioning. We believe every set should count, and every workout should build structural integrity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TIMELINE MILESTONES */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-neon-blue mb-3">
              Brand Journey
            </h2>
            <p className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight">
              OXYGEN MILESTONES
            </p>
            <div className="w-16 h-1 bg-gradient-to-r from-neon-blue to-neon-indigo mx-auto mt-4 rounded-full"></div>
          </div>

          {/* Timeline Structure */}
          <div className="relative max-w-4xl mx-auto pl-6 sm:pl-0">
            {/* Center line for desktop, left line for mobile */}
            <div className="absolute top-0 bottom-0 left-[15px] sm:left-1/2 w-[1px] bg-white/10 -translate-x-1/2"></div>

            <div className="space-y-12 sm:space-y-16">
              {milestones.map((ms, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div key={idx} className="relative flex flex-col sm:flex-row items-start sm:items-center">
                    {/* Pulsing indicator dot */}
                    <div className="absolute left-[-21px] sm:left-1/2 w-4 h-4 bg-black border-[3px] border-neon-blue rounded-full -translate-x-1/2 z-10 shadow-[0_0_8px_rgba(0,240,255,0.6)]"></div>

                    {/* Left space/card (Desktop) */}
                    <div className={`w-full sm:w-1/2 sm:pr-8 text-left sm:text-right ${isEven ? "sm:block" : "sm:invisible"}`}>
                      {isEven && (
                        <div className="glass-card rounded-2xl p-6 border border-white/5 text-left">
                          <span className="inline-block text-xs font-extrabold text-neon-blue tracking-wider mb-2">
                            {ms.year}
                          </span>
                          <h4 className="text-white text-lg font-bold uppercase tracking-wider mb-2">
                            {ms.title}
                          </h4>
                          <p className="text-gray-400 text-sm font-light leading-relaxed">
                            {ms.desc}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Right space/card (Desktop) */}
                    <div className={`w-full sm:w-1/2 sm:pl-8 text-left ${!isEven ? "sm:block" : "sm:hidden sm:invisible"}`}>
                      <div className="glass-card rounded-2xl p-6 border border-white/5">
                        <span className="inline-block text-xs font-extrabold text-neon-blue tracking-wider mb-2">
                          {ms.year}
                        </span>
                        <h4 className="text-white text-lg font-bold uppercase tracking-wider mb-2">
                          {ms.title}
                        </h4>
                        <p className="text-gray-400 text-sm font-light leading-relaxed">
                          {ms.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA SECTION */}
      <section className="py-20 bg-gradient-to-t from-[#050505] to-black border-t border-white/5 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h3 className="text-2xl sm:text-4xl font-black uppercase text-white mb-6">
            READY TO JOIN THE OXYGEN ARMY?
          </h3>
          <p className="text-gray-400 font-light leading-relaxed mb-8 max-w-xl mx-auto">
            Book a physical tour or schedule a personal training evaluation. See the facility for yourself at Stadium Lane, DHA Karachi.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/membership"
              className="px-10 py-4 bg-gradient-to-r from-neon-blue to-neon-indigo text-white font-bold uppercase tracking-wider text-xs rounded-full shadow-[0_0_15px_rgba(0,240,255,0.4)]"
            >
              Choose Your Membership
            </Link>
            <Link
              href="/contact"
              className="px-10 py-4 border border-white/10 hover:border-neon-blue text-xs font-bold uppercase tracking-wider text-white rounded-full bg-white/5 transition"
            >
              Contact Us Directly
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
