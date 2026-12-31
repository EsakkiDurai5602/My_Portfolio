import { BrandMark } from './TechIcons';

// Lightweight GPU-friendly decorative background layer (pointer-events-none, behind content).
const AmbientBackground = () => {
  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Layered soft base gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_15%_-10%,rgba(59,130,246,0.13),transparent_60%),radial-gradient(ellipse_75%_55%_at_88%_12%,rgba(124,58,237,0.10),transparent_60%),radial-gradient(ellipse_80%_60%_at_50%_100%,rgba(6,182,212,0.09),transparent_65%)] dark:bg-[radial-gradient(ellipse_90%_60%_at_15%_-10%,rgba(37,99,235,0.22),transparent_60%),radial-gradient(ellipse_75%_55%_at_88%_12%,rgba(124,58,237,0.16),transparent_60%),radial-gradient(ellipse_80%_60%_at_50%_100%,rgba(34,211,238,0.11),transparent_65%)]" />

      {/* Fine blueprint grid with subtle edge fade */}
      <div className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_80%_70%_at_50%_30%,#000_35%,transparent_95%)] opacity-80 dark:opacity-70" />

      {/* Soft animated gradient orbs */}
      <div className="absolute -top-32 -left-24 w-[420px] h-[420px] rounded-full bg-sky-300/35 dark:bg-blue-600/20 blur-[90px] animate-orb-drift will-change-transform" />
      <div className="absolute top-[18%] -right-32 w-[460px] h-[460px] rounded-full bg-violet-300/30 dark:bg-violet-600/18 blur-[100px] animate-orb-drift-rev will-change-transform" />
      <div className="absolute top-[58%] -left-28 w-[380px] h-[380px] rounded-full bg-cyan-200/35 dark:bg-cyan-500/14 blur-[95px] animate-orb-drift will-change-transform" />
      <div className="absolute bottom-[-120px] right-[10%] w-[440px] h-[440px] rounded-full bg-blue-200/35 dark:bg-indigo-600/18 blur-[100px] animate-orb-drift-rev will-change-transform" />

      {/* Subtle circuit-board trace lines in top corners (desktop only) */}
      <svg
        className="hidden lg:block absolute top-20 left-0 w-[320px] h-[240px] text-blue-500/[0.08] dark:text-cyan-400/[0.09]"
        viewBox="0 0 320 240"
        fill="none"
      >
        <path d="M0 40h72l24 24h76" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="176" cy="64" r="3.5" fill="currentColor" />
        <path d="M0 110h44l28 28h110l20-20h48" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="254" cy="118" r="3.5" fill="currentColor" />
        <path d="M28 190h88l22-22h52" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="194" cy="168" r="3.5" fill="currentColor" />
      </svg>

      <svg
        className="hidden lg:block absolute bottom-24 right-0 w-[320px] h-[240px] text-violet-500/[0.09] dark:text-violet-400/[0.11]"
        viewBox="0 0 320 240"
        fill="none"
      >
        <path d="M320 60h-84l-26 26h-66" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="140" cy="86" r="3.5" fill="currentColor" />
        <path d="M320 140h-62l-24 24H120" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="116" cy="164" r="3.5" fill="currentColor" />
        <path d="M320 198h-120l-20-20" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="177" cy="175" r="3" fill="currentColor" />
      </svg>

      {/* Edge decorative tech glyphs — far from text columns */}
      <div className="hidden xl:block absolute top-[34%] left-[2.5%] text-blue-500/[0.12] dark:text-blue-400/[0.14] animate-float-slow">
        <BrandMark name="java" className="w-10 h-10" />
      </div>
      <div className="hidden xl:block absolute top-[52%] right-[2.5%] text-emerald-500/[0.12] dark:text-emerald-400/[0.14] animate-float-med">
        <BrandMark name="spring" className="w-9 h-9" />
      </div>
      <div className="hidden xl:block absolute top-[72%] left-[3%] text-cyan-600/[0.12] dark:text-cyan-400/[0.14] animate-float-slow">
        <BrandMark name="docker" className="w-10 h-10" />
      </div>
      <div className="hidden xl:block absolute top-[84%] right-[3%] text-amber-500/[0.14] dark:text-amber-400/[0.14] animate-float-med">
        <BrandMark name="aws" className="w-10 h-10" />
      </div>

      {/* Tiny glowing geometric dots */}
      <span className="hidden md:block absolute top-[26%] left-[12%] h-2 w-2 rounded-full bg-cyan-400/45 animate-pulse-soft" />
      <span className="hidden md:block absolute top-[46%] right-[11%] h-2 w-2 rounded-full bg-violet-400/40 animate-pulse-soft" />
      <span className="hidden md:block absolute top-[69%] left-[14%] h-1.5 w-1.5 rounded-full bg-blue-500/45 animate-pulse-soft" />
    </div>
  );
};

export default AmbientBackground;
