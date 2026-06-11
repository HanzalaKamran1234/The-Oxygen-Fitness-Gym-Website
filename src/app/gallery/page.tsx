"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Eye } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const galleryItems = [
  {
    src: "/images/equipment-chest.jpg",
    title: "Strength Chest Fly Machine",
    category: "equipment",
  },
  {
    src: "/images/reception.jpg",
    title: "Reception Area & Gatorade Fridge",
    category: "reception",
  },
  {
    src: "/images/equipment-leg.jpg",
    title: "Leg Press Gym Arena",
    category: "equipment",
  },
  {
    src: "/images/trainer-lead.jpg",
    title: "Lead Trainer Usman Kamran",
    category: "trainers",
  },
  {
    src: "/images/trainer-female.png",
    title: "Conditioning Coach Sarah Khan",
    category: "trainers",
  },
  {
    src: "/images/trainer-male-2.png",
    title: "Hypertrophy Specialist Faraz Ahmed",
    category: "trainers",
  },
];

const categories = ["all", "equipment", "trainers", "reception"];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = galleryItems.filter(
    (item) => activeCategory === "all" || item.category === activeCategory
  );

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(
      (prevIndex) =>
        (prevIndex! - 1 + filteredItems.length) % filteredItems.length
    );
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prevIndex) => (prevIndex! + 1) % filteredItems.length);
  };

  return (
    <div className="bg-black text-white min-h-screen">
      {/* HERO HEADER */}
      <section className="relative py-20 bg-[#050505] border-b border-white/5 overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-neon-blue/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight mb-4">
            GYM <span className="neon-gradient-text">GALLERY</span>
          </h1>
          <p className="max-w-xl mx-auto text-gray-400 font-light text-sm sm:text-base leading-relaxed">
            Take a visual tour of our high-end workout zones, imported machinery, and professional coaching staff.
          </p>
        </div>
      </section>

      {/* GALLERY FILTER & GRID */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIndex(null); // Reset lightbox tracking when category changes
                }}
                className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-gradient-to-r from-neon-blue to-neon-indigo text-white shadow-[0_0_15px_rgba(0,240,255,0.3)]"
                    : "bg-white/5 border border-white/10 hover:border-white/20 text-gray-400 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry-like Responsive Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, idx) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={item.src}
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative rounded-2xl overflow-hidden aspect-[4/3] border border-white/5 bg-[#0a0a0a] cursor-pointer"
                >
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-w-768px) 100vw, 33vw"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center transition-all duration-300">
                    <div className="w-12 h-12 rounded-full bg-neon-blue/10 border border-neon-blue/30 flex items-center justify-center text-neon-blue mb-3 scale-75 group-hover:scale-100 transition-transform duration-300">
                      <Eye className="w-5 h-5" />
                    </div>
                    <span className="text-white text-sm font-bold uppercase tracking-wider text-center px-4">
                      {item.title}
                    </span>
                    <span className="text-[10px] text-neon-blue uppercase font-bold tracking-widest mt-1">
                      {item.category}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 sm:p-10 select-none"
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 z-50 text-gray-400 hover:text-white hover:bg-white/5 p-2 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-7 h-7" />
            </button>

            {/* Prev Button */}
            <button
              onClick={handlePrev}
              className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white hover:bg-white/5 p-3 rounded-full transition-colors z-45 cursor-pointer"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            {/* Image Viewer */}
            <div className="relative w-full max-w-4xl aspect-[4/3] flex items-center justify-center">
              <motion.div
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="relative w-full h-full"
              >
                <Image
                  src={filteredItems[lightboxIndex].src}
                  alt={filteredItems[lightboxIndex].title}
                  fill
                  className="object-contain"
                  sizes="100vw"
                  priority
                />
              </motion.div>
            </div>

            {/* Next Button */}
            <button
              onClick={handleNext}
              className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white hover:bg-white/5 p-3 rounded-full transition-colors z-45 cursor-pointer"
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            {/* Bottom Caption */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center text-gray-300 font-light text-sm uppercase tracking-wider">
              <span className="text-white font-bold">
                {filteredItems[lightboxIndex].title}
              </span>{" "}
              ({lightboxIndex + 1} / {filteredItems.length})
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* YOUTUBE SECTION */}
      <section className="py-24 bg-[#050505] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-neon-blue mb-3">
              Video Showcase
            </h2>
            <p className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight">
              OXYGEN ON YOUTUBE
            </p>
            <div className="w-16 h-1 bg-gradient-to-r from-neon-blue to-neon-indigo mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Official Oxygen Gym Tour",
                desc: "Walk through Karachi's elite training space, nutrition bar, and locker facilities.",
                embedId: "dQw4w9WgXcQ",
              },
              {
                title: "Coach Usman: Progressive Overload",
                desc: "Learn the scientific foundation of strength building and lifting cue execution.",
                embedId: "dQw4w9WgXcQ",
              },
              {
                title: "HIIT Workout Tips & Metabolic Burn",
                desc: "Maximize calorie oxidation and metabolic threshold with key rope & bike intervals.",
                embedId: "dQw4w9WgXcQ",
              },
            ].map((vid, idx) => (
              <div key={idx} className="glass-card rounded-2xl overflow-hidden border border-white/5 flex flex-col justify-between">
                <div className="relative aspect-video w-full">
                  <iframe
                    src={`https://www.youtube.com/embed/${vid.embedId}`}
                    title={vid.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full border-0"
                  ></iframe>
                </div>
                <div className="p-6">
                  <h4 className="text-white font-bold text-base uppercase tracking-wide mb-2">
                    {vid.title}
                  </h4>
                  <p className="text-gray-400 text-xs font-light leading-relaxed">
                    {vid.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

