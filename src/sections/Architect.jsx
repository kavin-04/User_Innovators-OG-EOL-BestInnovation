import React, { useState } from 'react';

export default function Architect() {
  const [criticalTargets, setCriticalTargets] = useState([]);
  const [isActivated, setIsActivated] = useState(false);

  const handleSunset = async () => {
    try {
      // 1. Fetching the 85-100% "CRITICAL_SUNSET" products
      const res = await fetch('http://127.0.0.1:5000/sunset-protocol-data');
      if (!res.ok) throw new Error("Sunset Data Link Offline");
      
      const data = await res.json();
      
      // 2. State updates directly without the alert pop-up
      setCriticalTargets(data);
      setIsActivated(true);
      
      // REMOVED: alert(`SUNSET PROTOCOL INITIATED...`);
      
    } catch (err) {
      console.error("Critical Protocol Link Failed:", err);
    }
  };

  return (
    <section id="architect" className="min-h-screen w-screen py-32 px-10 md:px-24 flex flex-col justify-start relative bg-transparent">
      <div className="z-10 w-full max-w-7xl mx-auto">
        <h2 className="text-[#A2FF00] text-7xl font-black font-['Orbitron'] mb-8 italic tracking-tighter text-glow-green uppercase">
          ARCHITECT_PORTAL
        </h2>
        
        <div className="border-y border-white/10 py-12 flex flex-col gap-10 mb-16">
          <div className="space-y-4">
            <p className="text-4xl text-white font-mono uppercase">
              STATUS: <span className={isActivated ? "text-red-600 animate-pulse" : "text-[#A2FF00]"}>
                {isActivated ? "PROTOCOL_EXECUTING" : "MONITORING_IDLE"}
              </span>
            </p>
            {isActivated && (
              <p className="text-red-500 font-mono text-xl uppercase tracking-[0.2em]">
                TARGET_LOCKED: {criticalTargets.length} CRITICAL_UNITS identified
              </p>
            )}
          </div>
          
          <button 
            onClick={handleSunset}
            className="w-fit bg-red-600/10 border-2 border-red-600 text-red-600 px-14 py-8 text-3xl font-black hover:bg-red-600 hover:text-white transition-all shadow-[0_0_40px_rgba(220,38,38,0.4)] uppercase tracking-tighter"
          >
            EXECUTE_SUNSET_PROTOCOL
          </button>
        </div>

        {/* The grid will now appear instantly below once handleSunset completes */}
        {isActivated && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-5 duration-700">
            {criticalTargets.map((target, idx) => (
              <div key={idx} className="p-8 border-l-8 border-red-600/50 bg-red-600/5 backdrop-blur-sm flex flex-col justify-between min-h-[300px] hover:bg-red-600/10 transition-all group">
                <div>
                  <span className="text-red-500/40 font-mono text-xs block mb-3 tracking-widest uppercase italic">
                    TARGET_SKU_{target.ap_id}
                  </span>
                  <h4 className="text-xl font-bold text-white uppercase leading-tight mb-6 line-clamp-2">
                    {target.name}
                  </h4>
                </div>
                
                <div>
                  <div className="inline-block border border-red-600 px-4 py-2 font-black italic tracking-widest text-lg mb-4 text-red-600 bg-red-600/10">
                    CRITICAL_SUNSET
                  </div>
                  <div className="flex justify-between items-center opacity-40 font-mono text-[10px] uppercase border-t border-red-600/30 pt-4 text-red-500">
                    <span>RISK_INDEX: {Math.round(target.low_demand_score)}%</span>
                    <span>[TERMINATE]</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}