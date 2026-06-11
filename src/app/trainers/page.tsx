"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Award, CheckCircle, Mail, Phone } from "lucide-react";

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const YoutubeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

const trainers = [
  {
    name: "Usman Kamran",
    role: "Lead Strength Coach",
    image: "/images/trainer-lead.jpg",
    specialty: "Powerlifting, Strength & Conditioning, Athletic Prep",
    experience: "8+ Years",
    certifications: [
      "NASM Performance Enhancement Specialist (PES)",
      "Kettlebell Athletics Level 2 Certified",
      "REPs Level 3 Personal Trainer",
    ],
    bio: "Usman specializes in biomechanical evaluation and progressive overload frameworks. He has trained competitive local powerlifters and athletes looking to build absolute force output.",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
  },
  {
    name: "Sarah Khan",
    role: "Senior Conditioning Coach",
    image: "/images/trainer-female.png",
    specialty: "Fat Loss, HIIT, Metabolic Conditioning, Female Fitness",
    experience: "6+ Years",
    certifications: [
      "ISSA Certified Fitness Trainer (CFT)",
      "F45 Training Coach Certification",
      "Certified Sports Nutrition Specialist (CSNS)",
    ],
    bio: "Sarah is a metabolic transformation specialist. She designs high-efficiency calorie burn circuits and structural core stability plans tailored for functional fat loss and toning.",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
  },
  {
    name: "Faraz Ahmed",
    role: "Transformation & Hypertrophy Specialist",
    image: "/images/trainer-male-2.png",
    specialty: "Bodybuilding, Sarcoplasmic Hypertrophy, Diet Planning",
    experience: "7+ Years",
    certifications: [
      "ACE Certified Personal Trainer (CPT)",
      "IFBB Advanced Bodybuilding Course",
      "Certified Strength & Conditioning Coach (CSCC)",
    ],
    bio: "Faraz focuses on hypertrophy coaching, targeted muscle volume accumulation, and custom meal planning. He helps clients achieve sustainable muscle building and contest prep.",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
  },
];

export default function TrainersPage() {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* HERO HEADER */}
      <section className="relative py-20 bg-[#050505] border-b border-white/5 overflow-hidden">
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-neon-blue/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight mb-4">
            ELITE <span className="neon-gradient-text">COACHES</span>
          </h1>
          <p className="max-w-xl mx-auto text-gray-400 font-light text-sm sm:text-base leading-relaxed">
            Train with Karachi's top sports science specialists, competitive strength athletes, and certified physique coaches.
          </p>
        </div>
      </section>

      {/* TRAINERS LIST */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {trainers.map((tr, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={idx}
                  className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-16 ${
                    isEven ? "" : "lg:flex-row-reverse"
                  }`}
                >
                  {/* Left: Trainer Image */}
                  <div className="w-full lg:w-5/12 flex justify-center">
                    <div className="relative w-full max-w-sm aspect-[3/4] rounded-3xl overflow-hidden border border-white/5 bg-[#0a0a0a] shadow-[0_0_30px_rgba(0,240,255,0.02)] group">
                      <Image
                        src={tr.image}
                        alt={tr.name}
                        fill
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-w-768px) 100vw, 40vw"
                        priority={idx === 0}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent"></div>
                    </div>
                  </div>

                  {/* Right: Info */}
                  <div className="w-full lg:w-7/12 space-y-6">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-neon-blue">
                        {tr.role}
                      </span>
                      <h2 className="text-3xl sm:text-4xl font-black uppercase text-white mt-1">
                        {tr.name}
                      </h2>
                    </div>

                    <p className="text-gray-400 font-light text-sm sm:text-base leading-relaxed">
                      {tr.bio}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/5">
                      {/* Specs */}
                      <div>
                        <span className="block text-xs uppercase tracking-wider text-gray-500 mb-2 font-bold">
                          Specialization
                        </span>
                        <span className="text-sm font-medium text-white">{tr.specialty}</span>
                      </div>
                      <div>
                        <span className="block text-xs uppercase tracking-wider text-gray-500 mb-2 font-bold">
                          Experience
                        </span>
                        <span className="text-sm font-medium text-white">{tr.experience}</span>
                      </div>
                    </div>

                    {/* Certifications */}
                    <div>
                      <span className="block text-xs uppercase tracking-wider text-gray-500 mb-3 font-bold">
                        Accredited Certifications
                      </span>
                      <ul className="space-y-2">
                        {tr.certifications.map((cert, cIdx) => (
                          <li key={cIdx} className="flex items-center gap-2 text-xs font-light text-gray-300">
                            <CheckCircle className="w-4 h-4 text-neon-blue shrink-0" />
                            <span>{cert}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Socials & CTA */}
                    <div className="flex flex-wrap items-center gap-4 pt-4">
                      <Link
                        href="/contact"
                        className="px-6 py-3 bg-white text-black font-bold uppercase tracking-wider text-xs rounded-full hover:bg-neon-blue hover:text-black transition duration-300"
                      >
                        Book PT Consultation
                      </Link>
                      
                      {/* Socials */}
                      <div className="flex gap-2">
                        <a
                          href={tr.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-full bg-white/5 border border-white/5 hover:border-neon-blue hover:text-neon-blue flex items-center justify-center transition"
                        >
                          <InstagramIcon className="w-4.5 h-4.5" />
                        </a>
                        <a
                          href={tr.youtube}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-full bg-white/5 border border-white/5 hover:border-neon-blue hover:text-neon-blue flex items-center justify-center transition"
                        >
                          <YoutubeIcon className="w-4.5 h-4.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PT BANNER */}
      <section className="py-24 bg-[#050505] border-t border-white/5 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <h3 className="text-2xl sm:text-4xl font-black uppercase text-white leading-none">
            WANT 1-ON-1 ATHLETIC COACHING?
          </h3>
          <p className="text-gray-400 font-light leading-relaxed max-w-xl mx-auto">
            Kickstart your training with an intensive onboarding phase. Get a custom training cycle, movement screening, and nutritional profiling.
          </p>
          <div className="pt-4">
            <Link
              href="/contact"
              className="px-10 py-4 rounded-full bg-gradient-to-r from-neon-blue to-neon-indigo text-white font-bold uppercase tracking-wider text-xs shadow-[0_0_15px_rgba(0,240,255,0.4)]"
            >
              Apply For Personal Training
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
