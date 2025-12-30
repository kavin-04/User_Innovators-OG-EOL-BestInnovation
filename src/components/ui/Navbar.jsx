import React from 'react';

export default function Navbar({ user, onLogout }) {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 p-8 flex justify-between items-center pointer-events-none">
      <div className="flex items-center gap-4 pointer-events-auto cursor-pointer" onClick={() => window.scrollTo({top:0, behavior:'smooth'})}>
        <h1 className="text-[#A2FF00] font-['Orbitron'] font-black text-5xl tracking-tighter text-glow-green">EOL</h1>
      </div>
      
      {/* INCREASED NAV SIZE: text-sm to text-2xl */}
      <div className="hidden lg:flex gap-16 font-mono text-2xl font-black text-white/40 pointer-events-auto">
        {user && (
          <>
            <button onClick={() => scrollToSection('market')} className="hover:text-[#A2FF00] hover:scale-110 transition-transform">01_PULSE</button>
            <button onClick={() => scrollToSection('architect')} className="hover:text-[#A2FF00] hover:scale-110 transition-transform">02_ARCHITECT</button>
            <button onClick={() => scrollToSection('quicktest')} className="hover:text-[#A2FF00] hover:scale-110 transition-transform">03_QUICKTEST</button>
            <button onClick={() => scrollToSection('nexus')} className="hover:text-[#A2FF00] hover:scale-110 transition-transform">04_CONTACT</button>
          </>
        )}
      </div>

      <div className="flex items-center gap-6 pointer-events-auto bg-white/5 backdrop-blur-xl p-4 px-8 rounded-full border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.3)]">
        {user ? (
          <div className="flex items-center gap-6">
             <div className="w-14 h-14 rounded-full bg-[#A2FF00]/20 border-2 border-[#A2FF00] flex items-center justify-center shadow-[0_0_15px_rgba(162,255,0,0.3)]">
                <span className="text-[#A2FF00] text-2xl font-black">{user.name[0].toUpperCase()}</span>
             </div>
             <div className="flex flex-col items-start">
               <span className="text-white font-mono text-xl font-bold tracking-tighter uppercase italic">
                 Welcome, <span className="text-[#A2FF00]">{user.name}</span>
               </span>
               {/* LOGOUT BUTTON */}
               <button 
                 onClick={onLogout}
                 className="text-red-500 font-mono text-xs uppercase tracking-widest hover:text-white transition-colors mt-1"
               >
                 [ DISCONNECT_SESSION ]
               </button>
             </div>
          </div>
        ) : (
          <span className="text-white/20 font-mono text-sm uppercase tracking-widest">Unauthorized_Access</span>
        )}
      </div>
    </nav>
  );
}