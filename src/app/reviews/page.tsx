"use client";

import React, { useState } from "react";
import { Star, MessageSquare, Check, Flame, Trophy, ShieldCheck, Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const reviewStats = [
  { value: "4.7 / 5", label: "Google Business Rating", icon: Star },
  { value: "55+", label: "Verified Reviews", icon: MessageSquare },
  { value: "98%", label: "Recommendation Rate", icon: Heart },
  { value: "4.9 / 5", label: "Coaching Score", icon: Trophy },
];

const sentimentTags = [
  "all",
  "Friendly Trainers",
  "Best Equipment",
  "Great Environment",
  "Professional Staff",
  "Excellent Services",
];

const reviewsList = [
  {
    author: "Hammad Siddiqui",
    role: "Verified Member",
    date: "2 Weeks Ago",
    rating: 5,
    text: "The Oxygen Gym is hands down the best fitness club in DHA Karachi. The equipment is absolute top-tier, and the hygiene is flawless. The electric cyan lighting and music keep the vibe highly motivating. Best equipment in DHA!",
    tag: "Best Equipment",
  },
  {
    author: "Sarah Khan",
    role: "Personal Training Client",
    date: "1 Month Ago",
    rating: 5,
    text: "The coaching team is highly professional and knowledgeable. They track every lift, adjust your posture, and guide your diet plan. The environment is extremely respectful for female members.",
    tag: "Professional Staff",
  },
  {
    author: "Zainab Raza",
    role: "Athlete",
    date: "3 Weeks Ago",
    rating: 5,
    text: "Pristine changing rooms, top locker hygiene, and a super welcoming vibe. The staff is always smiling and greeting you. Best place to train in DHA Karachi.",
    tag: "Great Environment",
  },
  {
    author: "Ali Murtaza",
    role: "Powerlifter",
    date: "1 Month Ago",
    rating: 5,
    text: "Great atmosphere, high quality barbells, and plenty of plates. The strength building classes are phenomenal and the trainers know exactly how to cue proper form.",
    tag: "Friendly Trainers",
  },
  {
    author: "Usman Malik",
    role: "Executive Member",
    date: "2 Months Ago",
    rating: 5,
    text: "Outstanding premium services. Pre-workout espressos at the reception bar and digital lockers make training here super convenient. High-end equipment and excellent support.",
    tag: "Excellent Services",
  },
  {
    author: "Hina Bilal",
    role: "Fitness Enthusiast",
    date: "2 Months Ago",
    rating: 4,
    text: "Top-notch training environment. The imported machines have smooth biomechanics and you rarely have to wait for your turn. Great customer relations.",
    tag: "Best Equipment",
  },
  {
    author: "Saad Sheikh",
    role: "Strength Client",
    date: "3 Months Ago",
    rating: 5,
    text: "I did a 3-month strength cycle with Coach Usman and doubled my deadlift numbers. The coaching is based on actual sports science, not generic routines. Best service in Karachi.",
    tag: "Excellent Services",
  },
];

export default function ReviewsPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredReviews = reviewsList.filter(
    (rev) => activeFilter === "all" || rev.tag === activeFilter
  );

  return (
    <div className="bg-black text-white min-h-screen">
      {/* HERO HEADER */}
      <section className="relative py-20 bg-[#050505] border-b border-white/5 overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-neon-blue/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight mb-4">
            MEMBER <span className="neon-gradient-text">REVIEWS</span>
          </h1>
          <p className="max-w-xl mx-auto text-gray-400 font-light text-sm sm:text-base leading-relaxed">
            See why over 2,500+ members in DHA Karachi trust Oxygen for their physique and strength transformation.
          </p>
        </div>
      </section>

      {/* STATS GRID */}
      <section className="py-20 border-b border-white/5 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {reviewStats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={idx}
                  className="glass-card rounded-2xl p-6 border border-white/5 text-center flex flex-col items-center"
                >
                  <div className="w-10 h-10 rounded-xl bg-neon-blue/10 border border-neon-blue/20 flex items-center justify-center text-neon-blue mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="block text-3xl font-black text-white tracking-tight">
                    {stat.value}
                  </span>
                  <span className="block text-xs uppercase tracking-wider text-gray-500 mt-1.5 font-medium">
                    {stat.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* REVIEW LIST & FILTER */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Sentiment Tags */}
          <div className="flex flex-wrap justify-center gap-2 mb-16">
            {sentimentTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveFilter(tag)}
                className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeFilter === tag
                    ? "bg-gradient-to-r from-neon-blue to-neon-indigo text-white shadow-[0_0_15px_rgba(0,240,255,0.3)]"
                    : "bg-white/5 border border-white/10 hover:border-white/20 text-gray-400 hover:text-white"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Review Grid/List */}
          <div className="space-y-6">
            <AnimatePresence mode="popLayout">
              {filteredReviews.map((rev) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  key={rev.author + rev.text.substring(0, 10)}
                  className="glass-card rounded-2xl p-6 sm:p-8 border border-white/5 relative"
                >
                  {/* Rating & Date */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex text-yellow-500 gap-0.5">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-[11px] text-gray-500 uppercase tracking-wider">
                      {rev.date}
                    </span>
                  </div>

                  {/* Review Text */}
                  <p className="text-gray-300 text-sm sm:text-base font-light italic leading-relaxed mb-6">
                    "{rev.text}"
                  </p>

                  {/* Author Meta */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <div>
                      <span className="block text-white font-extrabold text-sm uppercase tracking-wider">
                        {rev.author}
                      </span>
                      <span className="block text-[10px] text-gray-500 uppercase tracking-widest mt-0.5">
                        {rev.role}
                      </span>
                    </div>

                    <span className="text-[10px] font-bold text-neon-blue uppercase bg-neon-blue/5 border border-neon-blue/10 rounded-full px-3 py-1">
                      {rev.tag}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {filteredReviews.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                No reviews found matching this criteria.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 bg-[#050505] border-t border-white/5 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <h3 className="text-2xl sm:text-4xl font-black uppercase text-white leading-none">
            HAVE A REVIEW TO SHARE?
          </h3>
          <p className="text-gray-400 font-light leading-relaxed max-w-xl mx-auto">
            Your transformation feedback keeps our coaches motivated. Let us know how we can elevate your experience.
          </p>
          <div className="pt-4">
            <a
              href="https://google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-4 rounded-full bg-white text-black font-bold uppercase tracking-wider text-xs hover:bg-neon-blue hover:text-black transition duration-300 inline-block"
            >
              Write Google Review
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
