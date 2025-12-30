import React from 'react';
import { useDemandAPI } from '../hooks/useDemandAPI';

export default function MarketPulse() {
  const { data, loading, error } = useDemandAPI();

  const getStatusColor = (status) => {
    switch(status) {
      case 'CRITICAL_SUNSET': return 'text-red-500 border-red-500';
      case 'DEMAND_DECAY': return 'text-[#FFB800] border-[#FFB800]';
      case 'STAGNANT_INVENTORY': return 'text-[#A2FF00] border-[#A2FF00]';
      default: return 'text-white border-white';
    }
  };

  return (
    <section id="market" className="min-h-screen w-screen p-10 md:p-24 flex flex-col justify-start bg-transparent relative overflow-hidden">
      
      {/* BACKGROUND TYPOGRAPHY: Locked behind the header */}
      <div className="relative w-full mb-20">
        <h2 className="text-[18vw] font-black text-white opacity-5 absolute top-[-5vw] left-[-2vw] leading-none select-none tracking-tighter z-0">
          STATUS
        </h2>
        
        <h3 className="relative z-10 text-[#A2FF00] text-6xl font-black tracking-widest font-['Orbitron'] text-glow-green uppercase">
          MARKET_HEALTH_MONITOR
        </h3>
      </div>

      {/* DATA GRID */}
      <div className="z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.map((item, idx) => (
            <div key={idx} className="p-8 border-l-8 border-white/10 bg-white/[0.02] backdrop-blur-md hover:bg-white/[0.05] transition-all group">
              <span className="text-white/20 font-mono text-sm block mb-2 uppercase">ID: {item.ap_id}</span>
              <h4 className="text-xl font-bold text-white uppercase mb-6 line-clamp-2 min-h-[3rem]">
                {item.name}
              </h4>
              
              <div className={`inline-block border px-4 py-2 font-black italic tracking-widest text-xl ${getStatusColor(item.market_status)}`}>
                {item.market_status}
              </div>

              <div className="mt-4 flex justify-between items-center opacity-40 font-mono text-xs uppercase border-t border-white/5 pt-4">
                <span>RISK_INDEX: {Math.round(item.low_demand_score)}%</span>
                <span>[SECURED]</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}