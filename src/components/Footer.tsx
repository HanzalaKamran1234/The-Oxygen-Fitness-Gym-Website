import React from "react";
import Link from "next/link";
import CustomLogo from "./CustomLogo";
import {
  MapPin,
  Phone,
  Clock,
  Star,
  Mail,
} from "lucide-react";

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

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] border-t border-white/5 pt-16 pb-8 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Logo & Brand Info */}
          <div className="space-y-6">
            <Link href="/" className="inline-block">
              <CustomLogo className="h-10" />
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed font-light">
              Experience the pinnacle of luxury, energy, and performance at Karachi's elite training facility. Unlock your ultimate potential.
            </p>
            {/* Google Rating */}
            <div className="flex items-center gap-3 bg-white/5 border border-white/5 rounded-xl p-3 w-fit">
              <div className="flex items-center text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <div className="text-xs">
                <span className="text-white font-bold">4.7 / 5</span>{" "}
                <span className="text-gray-500 font-light">(55+ Google Reviews)</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-6">
              Navigate
            </h3>
            <ul className="space-y-4 text-sm font-light">
              <li>
                <Link href="/" className="hover:text-neon-blue transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-neon-blue transition-colors">
                  About Story
                </Link>
              </li>
              <li>
                <Link href="/classes" className="hover:text-neon-blue transition-colors">
                  Programs & Classes
                </Link>
              </li>
              <li>
                <Link href="/trainers" className="hover:text-neon-blue transition-colors">
                  Elite Trainers
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="hover:text-neon-blue transition-colors">
                  Gym Facilities
                </Link>
              </li>
              <li>
                <Link href="/membership" className="hover:text-neon-blue transition-colors">
                  Membership Plans
                </Link>
              </li>
            </ul>
          </div>

          {/* Timing & Contact */}
          <div className="space-y-6">
            <div>
              <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-6">
                Hours of Operation
              </h3>
              <ul className="space-y-3 text-sm font-light">
                <li className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-neon-blue shrink-0" />
                  <div>
                    <span className="block text-white font-medium">Mon - Sat</span>
                    <span className="text-xs text-gray-500">6:00 AM - 11:00 PM</span>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-neon-blue/60 shrink-0" />
                  <div>
                    <span className="block text-white font-medium">Sunday</span>
                    <span className="text-xs text-gray-500">11:00 AM - 6:00 PM</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Find Us */}
          <div className="space-y-6">
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-6">
              Oxygen Gym DHA
            </h3>
            <ul className="space-y-4 text-sm font-light">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-neon-blue shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  42C, 1st Floor, Stadium Lane, 03 Khayaban-e-Mujahid, Stadium Commercial Area, DHA Karachi, Pakistan
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-neon-blue shrink-0" />
                <a href="tel:+923442522206" className="hover:text-neon-blue transition-colors">
                  +92 344 2522206
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-neon-blue shrink-0" />
                <a href="mailto:info@oxygenfitness.pk" className="hover:text-neon-blue transition-colors">
                  info@oxygenfitness.pk
                </a>
              </li>
            </ul>

            {/* Social Icons */}
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/5 hover:border-neon-blue hover:text-neon-blue flex items-center justify-center transition-all duration-300"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/5 hover:border-neon-blue hover:text-neon-blue flex items-center justify-center transition-all duration-300"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/5 hover:border-neon-blue hover:text-neon-blue flex items-center justify-center transition-all duration-300"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 mt-12 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-light text-gray-500">
          <p>© {currentYear} THE OXYGEN FITNESS GYM. All Rights Reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
            <Link href="/sitemap" className="hover:text-white transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
