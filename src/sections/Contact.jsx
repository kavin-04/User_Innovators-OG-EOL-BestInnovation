import React from 'react';

export default function Contact() {
  const team = [
    { 
      name: "VARSHA SK", 
      role: "FRONTEND DEVELOPER", 
      // Ensure these images exist in your public/static folder
      image: "/static/varsha.png", 
      github: "https://github.com/varshh06", 
      linkedin: "https://linkedin.com/in/varsha-sk-387a702a3" 
    },
    { 
      name: "BALASUBRAMANIAN S", 
      role: "FRONTEND DEVELOPER", 
      // Ensure these images exist in your public/static folder
      image: "/static/BALA.jpg", 
      github: "https://github.com/praveenvel005", 
      linkedin: "https://linkedin.com/in/balasubramaniansenthilvel" 
    },
    
    { 
      name: "KAVIN C", 
      role: "UI/UX DESIGNER", 
      // Ensure these images exist in your public/static folder
      image: "/static/kavin.jpg", 
      github: "https://github.com/kavin-04", 
      linkedin: "https://linkedin.com/in/kavin040405" 
    },
    { 
      name: "RUTHEESHWARAN P", 
      role: "BACKEND DEVELOPER | ML ENGINEER", 
      image: "/static/rutheesh.jpg", 
      github: "https://github.com/rutheeshwaran", 
      linkedin: "https://linkedin.com/in/rutheeshwaran-prabakaran-5ru" 
    }
  ];

  return (
    <section id="nexus" className="min-h-screen w-screen p-20 flex flex-col items-center justify-center bg-black/40 border-t border-white/5 relative z-10">
      <h2 className="text-[#A2FF00] font-['Orbitron'] text-5xl mb-16 tracking-widest text-glow-green uppercase">
        SYSTEM_CONTRIBUTORS
      </h2>
      
      <div className="flex flex-wrap justify-center gap-16">
        {team.map(member => (
          <div key={member.name} className="text-center group">
            {/* Image Container with existing Industrial Border */}
            <div className="w-48 h-48 rounded-none bg-zinc-900 border-2 border-[#A2FF00] mb-6 overflow-hidden relative shadow-[0_0_15px_rgba(162,255,0,0.2)]">
               {/* 1. Dynamic Image from public/static folder */}
               <img 
                 src={member.image} 
                 alt={member.name} 
                 className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
               />
               <div className="absolute inset-0 bg-[#A2FF00]/10 group-hover:bg-transparent transition-all pointer-events-none" />
            </div>

            <h4 className="text-[#A2FF00] font-['Orbitron'] font-bold text-xl uppercase tracking-tighter">
              {member.name}
            </h4>
            <p className="text-white/40 font-mono text-sm mb-4 tracking-tighter uppercase italic">
              {member.role}
            </p>

            <div className="flex justify-center gap-6 text-xs font-mono">
              {/* 2. Links updated to open in new tabs */}
              <a 
                href={member.github} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-white/60 hover:text-[#A2FF00] underline tracking-widest"
              >
                GITHUB
              </a>
              <a 
                href={member.linkedin} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-white/60 hover:text-[#A2FF00] underline tracking-widest"
              >
                LINKEDIN
              </a>
            </div>
          </div>
        ))}
      </div>
      
      <footer className="mt-32 font-mono text-xs tracking-[0.5em] text-white/20 uppercase">
        @EOL_TERMINAL 
      </footer>
    </section>
  );
}