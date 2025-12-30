import React from 'react';

export default function Hero() {
  return (
    <section className="h-screen w-screen flex flex-col justify-center px-10 md:px-24 bg-transparent relative overflow-hidden">
      <div className="z-10 mt-20">
        {/* Massive Scale Typography */}
        <h1 className="text-huge font-['Orbitron'] font-black italic tracking-tighter leading-[0.75]">
          <span className="text-[#A2FF00] text-glow-green">EOL</span><br />
          <span className="text-white opacity-10">SYSTEM</span>
        </h1>
        
        {/* Content Box with Industrial Border */}
        <div className="mt-[-2rem] max-w-4xl border-l-[12px] border-[#A2FF00] pl-10 py-6">
          <p className="text-4xl md:text-6xl font-black text-white leading-tight uppercase tracking-tight">
            INTERCEPTING THE <br />
            <span className="text-[#FFB800]">PRODUCT SUNSET.</span>
          </p>
          <p className="mt-6 text-2xl text-white/30 font-mono tracking-[0.2em]">
          The EOL Command Center uses analytics to detect retail product decay, a process initially tested on raw Amazon datasets. By generating real-time risk scores, it flags high-risk inventory for the "Critical Sunset Protocol". This is visualized in a 3D terminal featuring Mr. EOL, Team EOL’s foregrounded representative.
          </p>
        </div>
      </div>

      {/* Decorative vertical line on the right */}
      <div className="absolute right-20 top-1/2 -translate-y-1/2 h-1/2 w-[1px] bg-gradient-to-b from-transparent via-[#A2FF00] to-transparent opacity-50" />
    </section>
  );
}