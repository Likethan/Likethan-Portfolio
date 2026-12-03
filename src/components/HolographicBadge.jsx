import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ShieldCheck, Cpu } from 'lucide-react';

export default function HolographicBadge() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="holo-badge-container relative flex flex-col items-center justify-center select-none w-full max-w-[380px] sm:max-w-[440px] lg:max-w-[460px] xl:max-w-[490px]">
      {/* Clean Restrained Ambient Emerald & Gold Backlight */}
      <div
        className="absolute -inset-6 rounded-3xl pointer-events-none -z-10 blur-2xl opacity-70"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(16, 185, 129, 0.16) 0%, rgba(197, 160, 89, 0.10) 45%, transparent 75%)',
        }}
      />

      {/* Clean Minimalist Loki-Themed Editorial Portfolio Card */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="asgardian-frame relative w-full rounded-2xl bg-[#06120a]/95 border border-[#c5a059]/30 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.9),0_0_35px_rgba(16,185,129,0.08)] overflow-hidden backdrop-blur-xl"
      >
        {/* Unobstructed High-Definition Portrait — Zero Overlays, Zero Touch Animation */}
        <div className="relative w-full aspect-[4/3.9] bg-[#040806] overflow-hidden border-b border-[#c5a059]/20">
          <img
            src="./profile_loki_hero.png"
            alt="Likethan K J — Full Stack Developer"
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover object-top"
            onError={(e) => {
              if (!e.currentTarget.src.endsWith('profile_loki.png')) {
                e.currentTarget.src = './profile_loki.png';
              } else {
                e.currentTarget.src = './profile_upright.png';
              }
            }}
          />
        </div>

        {/* Clean Dedicated Portfolio Identity Footer (Below Photo — Zero Overlap) */}
        <div className="p-5 sm:p-6 space-y-4 bg-gradient-to-b from-[#07160c]/90 to-[#040a06]">
          {/* Subtle Header Status Row */}
          <div className="flex items-center justify-between gap-2 text-[10px] sm:text-[11px] font-mono-code">
            <div className="inline-flex items-center gap-1.5 text-[#d4af37] font-bold tracking-wider">
              <Cpu className="w-3.5 h-3.5" />
              <span>DEV // PASS</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>ACTIVE 2026</span>
            </div>
          </div>

          {/* Name, Degree & Role */}
          <div className="flex items-start justify-between gap-3">
            <div>
              <h4 className="font-display font-black text-xl sm:text-2xl tracking-wide text-gradient-gold leading-tight">
                LIKETHAN K J
              </h4>
              <p className="text-xs sm:text-sm text-emerald-400 font-mono-code font-medium mt-1">
                Full Stack & Autonomous AI Engineer
              </p>
            </div>
            <span className="shrink-0 text-[11px] font-mono-code px-2.5 py-1 rounded-md bg-[#c5a059]/10 border border-[#c5a059]/30 text-[#f5e6a3] font-semibold">
              B.Tech AI&DS
            </span>
          </div>

          {/* Credential & Location Divider Row */}
          <div className="pt-3 border-t border-[#c5a059]/15 flex items-center justify-between text-[10px] sm:text-[11px] font-mono-code">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37]" />
              <span className="text-slate-400">CREDENTIAL ID</span>
              <span className="font-bold text-[#f5e6a3] tracking-widest">LK-8270-AI</span>
            </div>
            <span className="text-[#c5a059]/90 tracking-widest font-semibold">VSB // TAMIL NADU</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
