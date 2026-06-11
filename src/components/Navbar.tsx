"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Dumbbell } from "lucide-react";
import CustomLogo from "./CustomLogo";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Classes", href: "/classes" },
  { name: "Trainers", href: "/trainers" },
  { name: "Facilities", href: "/facilities" },
  { name: "Gallery", href: "/gallery" },
  { name: "Reviews", href: "/reviews" },
  { name: "Membership", href: "/membership" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#000000]/80 backdrop-blur-lg border-b border-white/5 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <CustomLogo />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative px-4 py-2 text-sm font-medium tracking-wide uppercase transition-colors ${
                    isActive ? "text-neon-blue font-semibold" : "text-gray-300 hover:text-white"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavBorder"
                      className="absolute bottom-0 left-4 right-4 h-[2px] bg-neon-blue drop-shadow-[0_0_8px_rgba(0,240,255,0.7)]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTAs */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="tel:+923442522206"
              className="flex items-center gap-2 text-sm font-semibold text-gray-300 hover:text-neon-blue transition-colors duration-300"
            >
              <Phone className="w-4 h-4 text-neon-blue" />
              <span>+92 344 2522206</span>
            </a>
            <Link
              href="/membership"
              className="relative group overflow-hidden rounded-full bg-gradient-to-r from-neon-blue to-neon-indigo p-[1px] focus:outline-none"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-neon-blue to-neon-indigo rounded-full opacity-70 group-hover:opacity-100 transition duration-500 blur-sm"></span>
              <span className="relative flex items-center justify-center gap-2 bg-black px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white transition duration-300 group-hover:bg-transparent">
                <Dumbbell className="w-4 h-4" />
                Join Now
              </span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="xl:hidden flex items-center gap-4">
            <Link
              href="/membership"
              className="relative group overflow-hidden rounded-full bg-gradient-to-r from-neon-blue to-neon-indigo p-[1px] md:inline-flex hidden"
            >
              <span className="relative flex items-center justify-center bg-black px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-white transition duration-300 group-hover:bg-transparent">
                Join Now
              </span>
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/5 focus:outline-none transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="xl:hidden bg-black border-b border-white/10 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1 sm:px-6">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`block px-3 py-3 rounded-md text-base font-semibold tracking-wide uppercase transition-all ${
                      isActive
                        ? "text-neon-blue bg-white/5 pl-6 border-l-2 border-neon-blue"
                        : "text-gray-300 hover:text-white hover:bg-white/5 pl-3"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <div className="pt-4 flex flex-col gap-4 px-3">
                <a
                  href="tel:+923442522206"
                  className="flex items-center gap-3 text-sm font-semibold text-gray-300 hover:text-neon-blue"
                >
                  <Phone className="w-4 h-4 text-neon-blue" />
                  <span>+92 344 2522206</span>
                </a>
                <Link
                  href="/membership"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center bg-gradient-to-r from-neon-blue to-neon-indigo text-white font-bold py-3 rounded-full text-sm uppercase tracking-wider shadow-[0_0_15px_rgba(0,240,255,0.4)]"
                >
                  Join Oxygen Fitness
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
