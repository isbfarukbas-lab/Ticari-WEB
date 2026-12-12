import React, { useEffect } from 'react';

interface ComingSoonOverlayProps {
  companyName?: string;
}

export const ComingSoonOverlay: React.FC<ComingSoonOverlayProps> = ({
  companyName = 'Mimari Tasarım Ürünleri & Yaşam Alanı Çözümleri',
}) => {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Çok Yakında"
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center px-6 py-10 text-center bg-[#0A0A0B]/55 backdrop-blur-md select-none overflow-hidden"
    >
      {/* Subtle radial vignette for maximum legibility while keeping blurred site visible */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at center, rgba(10, 10, 11, 0.58) 0%, rgba(10, 10, 11, 0.22) 65%, rgba(10, 10, 11, 0.45) 100%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center max-w-6xl mx-auto">
        {/* Brand Badge */}
        <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-lg mb-8 shadow-lg">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
          </span>
          <span className="font-display font-black tracking-tighter text-white text-lg sm:text-xl leading-none">
            RVOBA<sup className="text-[10px] font-bold ml-0.5">®</sup>
          </span>
        </div>

        {/* Giant Headline */}
        <h1
          className="font-display font-extrabold uppercase tracking-tight text-white leading-[0.95] drop-shadow-[0_12px_36px_rgba(0,0,0,0.55)]"
          style={{ fontSize: 'clamp(3.25rem, 11.5vw, 9rem)' }}
        >
          ÇOK YAKINDA
        </h1>

        {/* Divider Accent */}
        <div className="w-24 sm:w-32 h-1 rounded-full bg-white/70 mt-8 mb-6 shadow" />

        {/* Subtitle */}
        <p className="text-sm sm:text-lg md:text-xl font-medium text-white/90 max-w-xl leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
          {companyName}
        </p>
      </div>

      {/* Bottom subtle domain mark */}
      <div className="relative z-10 mt-12 text-[11px] sm:text-xs font-semibold tracking-[0.25em] uppercase text-white/65">
        rvoba.com
      </div>
    </div>
  );
};
