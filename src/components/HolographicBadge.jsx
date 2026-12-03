import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ShieldCheck, Cpu } from 'lucide-react';

export default function HolographicBadge() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="holo-badge-container relative flex flex-col items-center justify-center select-none w-full max-w-[380px] sm:max-w-[460px] lg:max-w-[500px] xl:max-w-[540px] pt-8 sm:pt-10">
      {/* 1. Behind-Arch Sacred Timeline Celestial Halo & Volumetric Glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10">
        {/* Deep Emerald & Antique Gold Volumetric Backlight */}
        <div className="w-[380px] sm:w-[500px] xl:w-[600px] h-[380px] sm:h-[500px] xl:h-[600px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.22)_0%,rgba(212,175,55,0.14)_38%,transparent_72%)] blur-2xl" />

        {/* Outer Sacred Timeline Orbit Ring */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
          className="absolute w-[350px] sm:w-[460px] xl:w-[550px] h-[350px] sm:h-[460px] xl:h-[550px] rounded-full border border-[#c5a059]/20"
        >
          <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#d4af37] shadow-[0_0_14px_#d4af37] flex items-center justify-center">
            <span className="w-1 h-1 rounded-full bg-[#040806]" />
          </span>
          <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#d4af37] shadow-[0_0_14px_#d4af37] flex items-center justify-center">
            <span className="w-1 h-1 rounded-full bg-[#040806]" />
          </span>
          <span className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#10b981] shadow-[0_0_12px_#10b981]" />
          <span className="absolute -right-1.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#10b981] shadow-[0_0_12px_#10b981]" />
        </motion.div>

        {/* Inner Counter-Rotating Temporal Loom Ring */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { rotate: -360 }}
          transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
          className="absolute w-[310px] sm:w-[410px] xl:w-[490px] h-[310px] sm:h-[410px] xl:h-[490px] rounded-full border border-dashed border-emerald-400/25"
        />

        {/* Branching Golden Timeline Filaments SVG Backdrop */}
        <svg
          viewBox="0 0 600 680"
          className="absolute w-[112%] h-[112%] opacity-65"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="timelineGoldL" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0" />
              <stop offset="45%" stopColor="#d4af37" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#f5e6a3" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="timelineGoldR" x1="100%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0" />
              <stop offset="45%" stopColor="#c5a059" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M80 620 C40 440, 20 260, 175 60" stroke="url(#timelineGoldL)" strokeWidth="1.2" />
          <path d="M520 620 C560 440, 580 260, 425 60" stroke="url(#timelineGoldR)" strokeWidth="1.2" />
          <path d="M40 540 C15 370, 55 190, 230 25" stroke="url(#timelineGoldL)" strokeWidth="0.9" strokeDasharray="4 6" />
          <path d="M560 540 C585 370, 545 190, 370 25" stroke="url(#timelineGoldR)" strokeWidth="0.9" strokeDasharray="4 6" />
        </svg>
      </div>

      {/* 2. Sovereign Horn-Inspired Geometric Crown Crest & Scepter Apex */}
      <div className="relative z-20 -mb-6 flex flex-col items-center pointer-events-none">
        <svg
          width="170"
          height="58"
          viewBox="0 0 170 58"
          fill="none"
          aria-hidden="true"
          className="drop-shadow-[0_0_16px_rgba(212,175,55,0.45)]"
        >
          <defs>
            <linearGradient id="asgardCrownGrad" x1="0" y1="0" x2="170" y2="58" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#947132" />
              <stop offset="50%" stopColor="#f5e6a3" />
              <stop offset="100%" stopColor="#947132" />
            </linearGradient>
          </defs>
          {/* Sweeping Horn-Inspired Arch Geometry */}
          <path
            d="M15 54 C24 38, 30 14, 18 4 C34 12, 46 32, 68 42 L85 16 L102 42 C124 32, 136 12, 152 4 C140 14, 146 38, 155 54"
            stroke="url(#asgardCrownGrad)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M42 52 C56 44, 70 40, 85 40 C100 40, 114 44, 128 52"
            stroke="url(#asgardCrownGrad)"
            strokeWidth="1.5"
            strokeOpacity="0.7"
          />
          {/* Emerald Mind/Temporal Core Jewel */}
          <polygon
            points="85,22 92,33 85,44 78,33"
            fill="#10b981"
            stroke="#f5e6a3"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      {/* 3. Grand Asgardian Cathedral Arch Showcase */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="relative w-full rounded-t-[240px] rounded-b-3xl p-[3px] bg-gradient-to-b from-[#f5e6a3]/70 via-[#c5a059]/40 to-[#10b981]/40 shadow-[0_35px_90px_-15px_rgba(0,0,0,0.95),0_0_55px_rgba(212,175,55,0.22)]"
      >
        <div className="relative w-full rounded-t-[237px] rounded-b-[21px] bg-[#040906] overflow-hidden border border-[#d4af37]/30">
          {/* Top Floating Status Bar (Preserving Exact Original Badges) */}
          <div className="absolute top-6 left-0 right-0 z-20 flex items-center justify-center gap-2 px-4 pointer-events-none">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#040a07]/85 border border-[#c5a059]/40 backdrop-blur-md text-[10px] sm:text-[11px] font-mono-code text-[#f5e6a3] shadow-lg">
              <Cpu className="w-3 h-3 text-[#d4af37]" />
              <span className="font-bold tracking-wider">DEV // PASS</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#040a07]/85 border border-emerald-500/40 backdrop-blur-md text-[10px] sm:text-[11px] font-mono-code text-emerald-400 font-semibold shadow-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>ACTIVE 2026</span>
            </div>
          </div>

          {/* Full-Bleed High-Definition Loki Portrait — Zero Touch/Hover Motion */}
          <div className="relative w-full aspect-[4/4.75] bg-[#040806] overflow-hidden">
            <img
              src="./profile_loki_hero.png"
              alt="Likethan K J — Full Stack Developer"
              loading="eager"
              decoding="async"
              className="w-full h-full object-cover object-[50%_12%] scale-[1.03]"
              onError={(e) => {
                if (!e.currentTarget.src.endsWith('profile_loki.png')) {
                  e.currentTarget.src = './profile_loki.png';
                } else {
                  e.currentTarget.src = './profile_upright.png';
                }
              }}
            />

            {/* Subtle Inner Rim & Bottom Atmospheric Blend into Nameplate */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 34%, transparent 48%, rgba(4, 8, 6, 0.55) 88%, rgba(4, 8, 6, 0.92) 100%)',
              }}
            />
            <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#040806] via-[#040806]/80 to-transparent pointer-events-none" />

            {/* Delicate Inner Arch Hairline Accent */}
            <div className="absolute inset-2.5 rounded-t-[228px] rounded-b-2xl border border-[#f5e6a3]/15 pointer-events-none" />
          </div>

          {/* 4. Integrated Sovereign Telemetry Plaque */}
          <div className="relative z-20 -mt-12 px-5 sm:px-6 pb-5 pt-3 bg-gradient-to-b from-transparent via-[#050e08]/95 to-[#040a06]">
            {/* Ornamental Divider Line */}
            <div className="timeline-rule mb-3.5" />

            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="font-display font-black text-2xl sm:text-[26px] tracking-wide text-gradient-gold leading-tight">
                  LIKETHAN K J
                </h4>
                <p className="text-xs sm:text-sm text-emerald-400 font-mono-code font-medium mt-0.5">
                  Full Stack & Autonomous AI Engineer
                </p>
              </div>
              <span className="shrink-0 text-[11px] font-mono-code px-2.5 py-1 rounded-full bg-[#c5a059]/15 border border-[#c5a059]/40 text-[#f5e6a3] font-bold">
                B.Tech AI&DS
              </span>
            </div>

            {/* Credential & Institution Footer */}
            <div className="mt-3.5 pt-3 border-t border-[#c5a059]/20 flex items-center justify-between text-[10px] sm:text-[11px] font-mono-code">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37]" />
                </div>
                <div>
                  <span className="text-slate-400 mr-1.5">CREDENTIAL ID</span>
                  <span className="font-bold text-[#f5e6a3] tracking-widest">LK-8270-AI</span>
                </div>
              </div>
              <span className="text-[#c5a059] tracking-widest font-bold">VSB // TAMIL NADU</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
