"use client";

import React from "react";
import Link from "next/link";
import {
  Activity,
  Shield,
  Zap,
  Award,
  TrendingUp,
  Clock,
  Gauge,
  Check,
  Dumbbell,
  Compass,
} from "lucide-react";

const classesList = [
  {
    title: "Weight Training",
    description: "Focus on proper weight room etiquette and mechanical execution. Learn how to target individual muscle groups using barbells, dumbbells, and cable systems for optimal neuromuscular activation.",
    duration: "60 Mins",
    difficulty: "All Levels",
    benefits: ["Neuromuscular Adaptation", "Hypertrophy", "Proper Joint Mechanics"],
    icon: Dumbbell,
  },
  {
    title: "Strength Building",
    description: "Master the big compound movements: squat, bench press, deadlift, and overhead press. Centered around linear progression and structural strength, this class builds a foundation that protects joints and shifts numbers.",
    duration: "75 Mins",
    difficulty: "Intermediate",
    benefits: ["Increased Absolute Power", "Enhanced Bone Density", "Core Rigidity"],
    icon: Shield,
  },
  {
    title: "Muscle Gain (Hypertrophy)",
    description: "High-volume structural hypertrophy workouts using split routines. Engineered to maximize muscular fatigue and metabolic stress to trigger sarcoplasmic and myofibrillar growth.",
    duration: "60 Mins",
    difficulty: "Intermediate/Advanced",
    benefits: ["Symmetric Hypertrophy", "Optimized Muscle Volume", "Definition"],
    icon: Activity,
  },
  {
    title: "Fat Loss & Shred",
    description: "Cardio-respiratory lifting intervals designed to keep your heart rate in the fat-burning zone. Employs circuit training and bodyweight progressions to shred fat reserves while preserving lean mass.",
    duration: "45 Mins",
    difficulty: "All Levels",
    benefits: ["High Post-Exercise Burn", "Cardio Conditioning", "Fat Oxidation"],
    icon: Zap,
  },
  {
    title: "HIIT (High Intensity Interval Training)",
    description: "Explosive, max-effort intervals mixed with brief active rest periods. Utilizing air-bikes, battle ropes, and kettlebells to push your VO2 Max to the limit and burn calories long after you leave the gym.",
    duration: "30-45 Mins",
    difficulty: "Advanced",
    benefits: ["Boosted VO2 Max", "Caloric Expenditure", "Cardio Endurance"],
    icon: Compass,
  },
  {
    title: "Cardio & Conditioning",
    description: "Steady-state zone 2 cardio training mixed with dynamic pacing drills. Designed to build aerobic capacity, increase mitochondrial health, and support faster recovery between heavy strength lifts.",
    duration: "45 Mins",
    difficulty: "All Levels",
    benefits: ["Aerobic Base Development", "Mitochondrial Health", "Faster Lift Recovery"],
    icon: Activity,
  },
  {
    title: "Functional Training",
    description: "Multi-planar athletic movements, rotational core work, and stability drills. Enhances structural balance, fixes muscular imbalances, and increases overall mobility for sports and daily lifestyle activities.",
    duration: "60 Mins",
    difficulty: "All Levels",
    benefits: ["Rotational Core Strength", "Improved Joint Mobility", "Asymmetric Balance"],
    icon: Award,
  },
  {
    title: "1-on-1 Personal Training",
    description: "Karachi's gold-standard coaching. Receive an individual evaluation, customized biomechanics tracking, macro targets, and dedicated support for every lift. Ideal for specific goals or advanced athletic prep.",
    duration: "Customized",
    difficulty: "Tailored",
    benefits: ["Biomechanical Tracking", "Custom Macro Targets", "100% Focused Support"],
    icon: Trophy,
  },
];

// Helper to handle fallback because Trophy is imported below or missing in imports, wait let's use Award for the last one or make sure it's valid. Let's make sure it is imported or replaced with Award to avoid typescript error.
import { Award as Trophy } from "lucide-react";

export default function ClassesPage() {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* HERO HEADER */}
      <section className="relative py-20 bg-[#050505] border-b border-white/5 overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-neon-blue/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight mb-4">
            TRAINING <span className="neon-gradient-text">PROGRAMS</span>
          </h1>
          <p className="max-w-xl mx-auto text-gray-400 font-light text-sm sm:text-base leading-relaxed">
            From raw powerlifting and body transformation to target fat-loss circuits, find the perfect class structured around progressive athletic gains.
          </p>
        </div>
      </section>

      {/* CLASSES GRID */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {classesList.map((cls, idx) => {
              const IconComp = cls.icon;
              return (
                <div
                  key={idx}
                  className="glass-card rounded-3xl p-8 sm:p-10 flex flex-col justify-between border border-white/5 group relative overflow-hidden"
                >
                  {/* Decorative faint background accent */}
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-neon-blue/5 rounded-full blur-2xl group-hover:bg-neon-blue/10 transition-colors duration-500 pointer-events-none"></div>

                  <div>
                    {/* Upper row: Icon & Specs */}
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-neon-blue">
                        <IconComp className="w-7 h-7" />
                      </div>
                      
                      <div className="flex gap-2">
                        <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-gray-400 border border-white/5 rounded-full px-3 py-1 bg-white/5">
                          <Clock className="w-3.5 h-3.5 text-neon-blue/75" />
                          {cls.duration}
                        </span>
                        <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-gray-400 border border-white/5 rounded-full px-3 py-1 bg-white/5">
                          <Gauge className="w-3.5 h-3.5 text-neon-blue/75" />
                          {cls.difficulty}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <h2 className="text-2xl font-black uppercase text-white tracking-wide mb-4">
                      {cls.title}
                    </h2>
                    <p className="text-gray-400 font-light text-sm leading-relaxed mb-6">
                      {cls.description}
                    </p>

                    {/* Benefits List */}
                    <div className="space-y-2.5 mb-8">
                      {cls.benefits.map((b, bIdx) => (
                        <div key={bIdx} className="flex items-center gap-2 text-xs text-gray-300 font-light">
                          <Check className="w-4 h-4 text-neon-blue shrink-0" />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions CTA */}
                  <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                    <Link
                      href="/contact"
                      className="text-xs font-bold uppercase tracking-wider text-white hover:text-neon-blue transition-colors flex items-center gap-1.5"
                    >
                      <span>Inquire Program</span>
                      <span>→</span>
                    </Link>
                    <Link
                      href="/membership"
                      className="px-5 py-2.5 rounded-full bg-white/5 border border-white/10 hover:border-neon-blue hover:bg-white/10 text-xs font-bold uppercase tracking-wider text-white transition-all"
                    >
                      Join Now
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-24 bg-[#050505] border-t border-white/5 relative overflow-hidden text-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-neon-blue/5 rounded-full blur-[160px] pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-6">
          <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white leading-none">
            NOT SURE WHICH PROGRAM FITS YOU?
          </h3>
          <p className="text-gray-400 font-light leading-relaxed max-w-xl mx-auto">
            Get a complimentary physical consultation and 1-day pass. Sit with our strength specialists and plan your path.
          </p>
          <div className="pt-4">
            <Link
              href="/contact"
              className="px-10 py-4 rounded-full bg-gradient-to-r from-neon-blue to-neon-indigo text-white font-bold uppercase tracking-wider text-xs shadow-[0_0_15px_rgba(0,240,255,0.4)]"
            >
              Book Physical Assessment
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
