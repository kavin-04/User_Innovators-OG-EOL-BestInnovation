import React from 'react';

export default function TeamCard({ name, role, github, linkedin }) {
  return (
    <div className="p-8 border-l-4 border-white/20 bg-white/[0.02] hover:border-[#A2FF00] hover:bg-[#A2FF00]/5 transition-all group">
      <div className="w-24 h-24 bg-zinc-900 border border-white/10 mb-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#A2FF00]/10 group-hover:bg-transparent transition-all" />
      </div>
      
      <h4 className="text-2xl font-black text-white font-['Orbitron'] group-hover:text-[#A2FF00] transition-colors uppercase">
        {name}
      </h4>
      <p className="text-[#FFB800] font-mono text-sm mb-6 tracking-widest">{role}</p>
      
      <div className="flex gap-6 font-mono text-[10px] text-white/30 italic">
        <a href={github} className="hover:text-white transition-colors underline decoration-[#A2FF00]">GITHUB_DATA</a>
        <a href={linkedin} className="hover:text-white transition-colors underline decoration-[#A2FF00]">LINKEDIN_LINK</a>
      </div>
    </div>
  );
}