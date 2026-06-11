"use client";

import React from "react";
import { motion } from "framer-motion";

export default function WhatsAppCTA() {
  const whatsappUrl =
    "https://wa.me/923442522206?text=Hi!%20I%20am%20interested%20in%20joining%20The%20Oxygen%20Fitness%20Gym.%20Could%20you%20please%20share%20membership%20details?";

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Ripple Animation Effect */}
      <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366]/30 animate-ping opacity-75"></span>
      
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-[0_0_20px_rgba(37,211,102,0.5)] hover:shadow-[0_0_30px_rgba(37,211,102,0.8)] transition-all duration-300 group"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.5, type: "spring", stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        title="Chat on WhatsApp"
      >
        <svg
          className="w-7 h-7 fill-current transition-transform duration-300 group-hover:rotate-6"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.035-4.48c1.661.988 3.324 1.514 5.353 1.515 5.4 0 9.79-4.386 9.793-9.789.002-2.618-1.012-5.08-2.859-6.93C16.483 2.467 14.032 1.45 11.453 1.45c-5.4 0-9.79 4.386-9.793 9.79-.001 2.13.562 4.21 1.633 6.07L2.246 21.03l3.846-1.51zm12.39-5.485c-.266-.133-1.576-.777-1.82-.866-.245-.09-.423-.133-.6.134-.178.266-.69.865-.845 1.042-.155.177-.312.2-.578.066-.266-.133-1.124-.414-2.141-1.32-.792-.707-1.327-1.58-1.483-1.847-.156-.266-.017-.41.117-.542.12-.12.266-.31.4-.466.133-.156.177-.266.266-.443.089-.178.045-.333-.022-.466-.067-.133-.6-1.443-.822-1.976-.217-.523-.455-.452-.6-.46-.14-.008-.302-.008-.464-.008-.162 0-.427.06-.65.305-.224.244-.855.836-.855 2.038 0 1.2.873 2.36 1.006 2.538.115.156 1.718 2.622 4.16 3.676.58.25 1.033.4 1.386.512.584.186 1.115.16 1.536.097.468-.07 1.576-.643 1.798-1.265.223-.622.223-1.154.156-1.265-.067-.11-.244-.177-.51-.31z" />
        </svg>
      </motion.a>
    </div>
  );
}
