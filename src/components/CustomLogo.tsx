import React from "react";

export default function CustomLogo({ className = "h-9" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 select-none ${className}`}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-auto h-full filter drop-shadow-[0_0_8px_rgba(0,240,255,0.5)]"
      >
        <circle
          cx="50"
          cy="50"
          r="38"
          stroke="url(#neonGradient)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray="160 80"
        />
        <path
          d="M50 20C66.5685 20 80 33.4315 80 50C80 66.5685 66.5685 80 50 80"
          stroke="#00f0ff"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.8"
        />
        <text
          x="44"
          y="62"
          fill="#ffffff"
          fontSize="36"
          fontWeight="bold"
          fontFamily="system-ui, sans-serif"
          textAnchor="middle"
        >
          O
        </text>
        <text
          x="68"
          y="72"
          fill="#00f0ff"
          fontSize="22"
          fontWeight="bold"
          fontFamily="system-ui, sans-serif"
          textAnchor="middle"
        >
          ₂
        </text>
        <defs>
          <linearGradient id="neonGradient" x1="0" y1="0" x2="100" y2="100">
            <stop offset="0%" stopColor="#00f0ff" />
            <stop offset="100%" stopColor="#0077ff" />
          </linearGradient>
        </defs>
      </svg>
      <div className="flex flex-col tracking-wider font-sans leading-none">
        <span className="text-lg font-black text-white uppercase tracking-widest leading-none">
          OXYGEN
        </span>
        <span className="text-[9px] font-semibold text-neon-blue uppercase tracking-[0.25em] leading-none mt-1">
          Fitness Gym
        </span>
      </div>
    </div>
  );
}
