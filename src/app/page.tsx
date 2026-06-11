"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  Zap,
  Users,
  Award,
  ChevronRight,
  ChevronLeft,
  Star,
  Play,
  ArrowRight,
  TrendingUp,
  Flame,
  Activity,
  Heart,
} from "lucide-react";

// Featured programs
const programs = [
  {
    title: "Weight Training",
    description: "Build raw strength, definition, and bone density with premium free weights and selectorized machines.",
    icon: Activity,
    benefits: ["Hypertrophy", "Strength", "Structural Integrity"],
    level: "All Levels",
  },
  {
    title: "Strength & Power",
    description: "Focus on functional powerlifts, core stability, and athletic explosiveness.",
    icon: Shield,
    benefits: ["Explosiveness", "Core Stability", "High Load Capacity"],
    level: "Intermediate/Advanced",
  },
  {
    title: "High Intensity (HIIT)",
    description: "Fast-paced intervals designed to maximize caloric burn, boost metabolism, and improve endurance.",
    icon: Flame,
    benefits: ["Rapid Fat Loss", "Cardiovascular Endurance", "High Energy"],
    level: "All Levels",
  },
  {
    title: "Personal Training",
    description: "1-on-1 coaching custom tailored to your biomechanics, nutrition goals, and schedule.",
    icon: Award,
    benefits: ["Custom Workouts", "Nutritional Guidance", "Accountability"],
    level: "Customized",
  },
];

// Facilities preview
const facilities = [
  {
    name: "Elite Strength Zone",
    image: "/images/equipment-chest.jpg",
    desc: "State-of-the-art selectorized, plate-loaded machines, and a premium free-weight area.",
  },
  {
    name: "Luxury Reception & Lounge",
    image: "/images/reception.jpg",
    desc: "A sleek, air-conditioned welcome desk and social lounge with custom nutrition options.",
  },
  {
    name: "Functional & Leg Arena",
    image: "/images/equipment-leg.jpg",
    desc: "Performance leg presses, squat racks, and dedicated rubber-floored high-performance zones.",
  },
];

// Reviews highlights
const testimonials = [
  {
    name: "Hammad Siddiqui",
    role: "Member since 2024",
    text: "The Oxygen Gym is hands down the best fitness club in DHA Karachi. The equipment is absolute top-tier, and the hygiene is flawless. The electric cyan lighting and music keep the vibe highly motivating.",
    rating: 5,
  },
  {
    name: "Sarah Khan",
    role: "Personal Training Client",
    text: "I hired a personal trainer here for fat loss, and the results have been incredible. The trainers are highly certified and professional. They track every lift and guide your diet step-by-step.",
    rating: 5,
  },
  {
    name: "Zainab Raza",
    role: "Athlete",
    text: "Pristine environment, friendly staff, and premium machines you won't find in standard gyms. The community is supportive and the parking is easy on Stadium Lane.",
    rating: 5,
  },
  {
    name: "Ali Murtaza",
    role: "Powerlifter",
    text: "Great atmosphere, high quality barbells, and plenty of plates. The strength building classes are phenomenal and the trainers know exactly how to cue proper form.",
    rating: 5,
  },
];

export default function HomePage() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="relative overflow-hidden bg-black text-white">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
        {/* Background Overlay Gradients */}
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/10 via-black/75 to-black"></div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-neon-blue/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-neon-indigo/10 rounded-full blur-[120px] pointer-events-none"></div>

        {/* Hero Background Image */}
        <div className="absolute inset-0 z-[-1] opacity-35 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/images/equipment-chest.jpg')" }}>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-neon-blue animate-pulse"></span>
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-300">
              Karachi's Elite Luxury Gym
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tight leading-none mb-6"
          >
            REDEFINE <br className="sm:hidden" /> YOUR{" "}
            <span className="neon-gradient-text">LIMITS</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="max-w-2xl mx-auto text-base sm:text-xl text-gray-400 font-light leading-relaxed mb-10"
          >
            Train in a premium, dark-themed facility with high-end global equipment, certified expert coaches, and an electric atmosphere designed for transformation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
          >
            <Link
              href="/membership"
              className="w-full sm:w-auto relative group overflow-hidden rounded-full bg-gradient-to-r from-neon-blue to-neon-indigo p-[1.5px] focus:outline-none"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-neon-blue to-neon-indigo rounded-full opacity-70 group-hover:opacity-100 transition duration-500 blur-md"></span>
              <span className="relative block bg-black hover:bg-transparent text-white font-bold uppercase tracking-wider text-xs px-10 py-4 rounded-full transition duration-300">
                Explore Memberships
              </span>
            </Link>
            <Link
              href="/contact"
              className="w-full sm:w-auto px-10 py-4 rounded-full border border-white/10 hover:border-neon-blue text-sm font-bold uppercase tracking-wider text-white bg-white/5 hover:bg-white/10 transition duration-300 flex items-center justify-center gap-2 group"
            >
              <span>Get Free Consultation</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>

          {/* Metrics / Statistics */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 mt-20 pt-10 border-t border-white/5 max-w-5xl mx-auto"
          >
            {[
              { value: "2,500+", label: "Members Transformed" },
              { value: "15+", label: "Certified Coaches" },
              { value: "10+", label: "Years Experience" },
              { value: "4.7★", label: "Google Rated (55+)" },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <span className="block text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {stat.value}
                </span>
                <span className="block text-xs uppercase tracking-wider text-gray-500 mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 2. WHY CHOOSE OXYGEN */}
      <section className="py-24 bg-[#050505] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-neon-blue mb-3">
              The Oxygen Advantage
            </h2>
            <p className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight">
              WHY OXYGEN STANDS APART
            </p>
            <div className="w-16 h-1 bg-gradient-to-r from-neon-blue to-neon-indigo mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Shield,
                title: "Premium Equipment",
                desc: "High-end biomechanically precise training machines designed to prevent injuries and optimize gains.",
              },
              {
                icon: Zap,
                title: "Elite Coaching Team",
                desc: "Work with NASM, ISSA, and specialized strength coaches with proven client transformations.",
              },
              {
                icon: Users,
                title: "Vibrant Community",
                desc: "Train alongside driven individuals, corporate professionals, and elite local athletes.",
              },
              {
                icon: Award,
                title: "Luxury Atmosphere",
                desc: "Dark ambient layout, premium air conditioning, glass partitions, and secure locker facilities.",
              },
            ].map((card, idx) => (
              <div
                key={idx}
                className="glass-card rounded-2xl p-8 flex flex-col justify-between hover:-translate-y-1"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-neon-blue/10 border border-neon-blue/20 flex items-center justify-center text-neon-blue mb-6">
                    <card.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-3 uppercase tracking-wide">
                    {card.title}
                  </h3>
                  <p className="text-gray-400 text-sm font-light leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FACILITIES GALLERY PREVIEW */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16">
            <div className="max-w-xl">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-neon-blue mb-3">
                Premium Environment
              </h2>
              <p className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight">
                OUR ELITE FACILITIES
              </p>
            </div>
            <Link
              href="/facilities"
              className="mt-6 md:mt-0 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-neon-blue hover:text-white transition-colors duration-300 group"
            >
              <span>Explore Facilities</span>
              <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {facilities.map((fac, idx) => (
              <div
                key={idx}
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] border border-white/5 bg-[#0a0a0a]"
              >
                <Image
                  src={fac.image}
                  alt={fac.name}
                  fill
                  sizes="(max-w-768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority={idx === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent flex flex-col justify-end p-6 z-10">
                  <h3 className="text-white font-extrabold text-lg uppercase tracking-wide mb-1">
                    {fac.name}
                  </h3>
                  <p className="text-gray-400 text-xs font-light leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {fac.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED PROGRAMS */}
      <section className="py-24 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-neon-blue mb-3">
              Engineered Training
            </h2>
            <p className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight">
              FEATURED FITNESS PROGRAMS
            </p>
            <div className="w-16 h-1 bg-gradient-to-r from-neon-blue to-neon-indigo mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {programs.map((prog, idx) => {
              const IconComp = prog.icon;
              return (
                <div
                  key={idx}
                  className="glass-card rounded-2xl p-8 md:p-10 flex flex-col justify-between border border-white/5"
                >
                  <div>
                    <div className="flex items-center justify-between mb-8">
                      <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-neon-blue">
                        <IconComp className="w-7 h-7" />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider text-gray-500 border border-white/5 rounded-full px-3 py-1 bg-white/5">
                        {prog.level}
                      </span>
                    </div>

                    <h3 className="text-white text-2xl font-black uppercase tracking-wide mb-4">
                      {prog.title}
                    </h3>
                    <p className="text-gray-400 font-light text-sm leading-relaxed mb-6">
                      {prog.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-8">
                      {prog.benefits.map((benefit, bIdx) => (
                        <span
                          key={bIdx}
                          className="text-xs font-medium bg-neon-blue/5 border border-neon-blue/10 text-neon-blue px-3 py-1 rounded-full"
                        >
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    href="/classes"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white hover:text-neon-blue transition-colors group pt-4 border-t border-white/5"
                  >
                    <span>View Program Details</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. TRAINER SHOWCASE PREVIEW */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Col: Info */}
            <div className="lg:col-span-5 space-y-6">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-neon-blue">
                Elite Coaching
              </h2>
              <h3 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white leading-none">
                TRAIN WITH THE BEST IN KARACHI
              </h3>
              <p className="text-gray-400 font-light leading-relaxed">
                Oxygen trainers aren't just rep counters. They are certified sports science specialists, powerlifters, and nutrition consultants dedicated to scientific, progressive overload training.
              </p>
              <ul className="space-y-3 font-light text-sm text-gray-300">
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-neon-blue"></span>
                  Personalized Progressive Overload Plans
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-neon-blue"></span>
                  Form Correction & Biomechanical Evaluation
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-neon-blue"></span>
                  Macronutrient & Meal Planning Guides
                </li>
              </ul>
              <div className="pt-4">
                <Link
                  href="/trainers"
                  className="px-8 py-3.5 rounded-full bg-white text-black font-bold uppercase tracking-wider text-xs hover:bg-neon-blue hover:text-black transition duration-300 inline-block"
                >
                  Meet All Trainers
                </Link>
              </div>
            </div>

            {/* Right Col: Featured Lead Trainer */}
            <div className="lg:col-span-7 flex justify-center">
              <div className="relative w-full max-w-md aspect-[3/4] rounded-2xl overflow-hidden border border-white/5 bg-[#0a0a0a] group">
                <Image
                  src="/images/trainer-lead.jpg"
                  alt="Lead Trainer Usman"
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-w-768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex flex-col justify-end p-8 z-10">
                  <span className="text-xs font-bold uppercase tracking-wider text-neon-blue mb-1">
                    Lead Strength Coach
                  </span>
                  <h4 className="text-white text-2xl font-black uppercase tracking-wide">
                    Usman Kamran
                  </h4>
                  <p className="text-gray-400 text-xs font-light mt-1">
                    NASM-PES, Kettlebell Level 2 | 8+ Years Experience
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS / CUSTOMER REVIEWS */}
      <section className="py-24 bg-[#050505] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-blue/5 rounded-full blur-[160px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-neon-blue mb-3">
              Member Success
            </h2>
            <p className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight">
              REVIEWS FROM OUR COMMUNITY
            </p>
            <div className="w-16 h-1 bg-gradient-to-r from-neon-blue to-neon-indigo mx-auto mt-4 rounded-full"></div>
          </div>

          {/* Testimonial Active Display */}
          <div className="max-w-4xl mx-auto">
            <div className="relative min-h-[280px] flex items-center justify-center text-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTestimonial}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="glass-card rounded-3xl p-8 sm:p-12 border border-white/5"
                >
                  {/* Stars */}
                  <div className="flex justify-center text-yellow-500 mb-6 gap-1">
                    {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="text-lg sm:text-xl font-light italic text-gray-300 leading-relaxed mb-8">
                    "{testimonials[activeTestimonial].text}"
                  </p>

                  {/* Author */}
                  <div>
                    <span className="block text-white font-extrabold text-sm uppercase tracking-wider">
                      {testimonials[activeTestimonial].name}
                    </span>
                    <span className="block text-xs text-gray-500 mt-1 uppercase tracking-wide">
                      {testimonials[activeTestimonial].role}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slider Navigation */}
            <div className="flex justify-center gap-6 mt-8">
              <button
                onClick={prevTestimonial}
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 hover:border-neon-blue hover:text-neon-blue flex items-center justify-center text-white transition duration-300"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextTestimonial}
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 hover:border-neon-blue hover:text-neon-blue flex items-center justify-center text-white transition duration-300"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. INSTAGRAM / SOCIAL BANNER */}
      <section className="py-24 bg-black border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-neon-blue font-bold text-xs uppercase tracking-[0.2em] mb-3">
              Stay Connected
            </h2>
            <h3 className="text-2xl sm:text-4xl font-black uppercase text-white tracking-tight">
              JOIN OXYGEN ON INSTAGRAM
            </h3>
            <p className="text-gray-400 font-light text-sm mt-3">
              Follow us on Instagram for daily motivation, nutrition guides, and workout reels.
            </p>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-6 px-6 py-2.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-wider hover:border-neon-blue text-white hover:text-neon-blue transition duration-300"
            >
              <span>@oxygenfitnessgym</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Dummy Instagram Feed Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "/images/reception.jpg",
              "/images/equipment-chest.jpg",
              "/images/equipment-leg.jpg",
              "/images/trainer-lead.jpg",
            ].map((img, idx) => (
              <div
                key={idx}
                className="relative aspect-square rounded-xl overflow-hidden group border border-white/5"
              >
                <Image
                  src={img}
                  alt={`Instagram Post ${idx + 1}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-w-768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-8 h-8 text-white"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CTA CONSULTATION BANNER */}
      <section className="py-24 bg-gradient-to-r from-[#000000] via-[#080808] to-[#000000] relative overflow-hidden border-t border-white/5">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-neon-blue/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Info */}
            <div className="lg:col-span-6 space-y-6">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-neon-blue">
                Take Action Today
              </h2>
              <h3 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white leading-none">
                START YOUR FITNESS TRANSFORMATION
              </h3>
              <p className="text-gray-400 font-light leading-relaxed">
                Schedule a free 1-on-1 goal assessment consultation with one of our lead coaches. We'll map your fitness milestones, assess your training load, and outline a nutrition plan.
              </p>
            </div>

            {/* Action */}
            <div className="lg:col-span-6 flex justify-end">
              <div className="w-full max-w-md bg-[#0a0a0a]/80 border border-white/5 rounded-3xl p-8 sm:p-10 backdrop-blur-md">
                <h4 className="text-white text-xl font-bold uppercase tracking-wider mb-6">
                  Book A Free Consultation
                </h4>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert("Thank you! Our fitness consultant will contact you on WhatsApp / Phone within 2 hours.");
                  }}
                  className="space-y-4"
                >
                  <div>
                    <input
                      type="text"
                      placeholder="Your Full Name"
                      required
                      className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-neon-blue focus:outline-none rounded-xl px-4 py-3.5 text-sm font-light transition duration-300 text-white"
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      placeholder="Phone / WhatsApp Number"
                      required
                      className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-neon-blue focus:outline-none rounded-xl px-4 py-3.5 text-sm font-light transition duration-300 text-white"
                    />
                  </div>
                  <div>
                    <select
                      required
                      defaultValue=""
                      className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-neon-blue focus:outline-none rounded-xl px-4 py-3.5 text-sm font-light transition duration-300 text-white"
                    >
                      <option value="" disabled className="bg-black">Select Your Primary Goal</option>
                      <option value="weight-loss" className="bg-black text-white">Fat Loss & Conditioning</option>
                      <option value="muscle-gain" className="bg-black text-white">Muscle Hypertrophy & Bulk</option>
                      <option value="strength" className="bg-black text-white">Powerlifting & Strength</option>
                      <option value="health" className="bg-black text-white">General Health & Mobility</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-neon-blue to-neon-indigo text-white font-bold py-4 rounded-xl text-xs uppercase tracking-wider shadow-[0_0_15px_rgba(0,240,255,0.3)] hover:shadow-[0_0_25px_rgba(0,240,255,0.5)] transition duration-500 cursor-pointer"
                  >
                    Submit Booking Request
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
