import React, { useState } from 'react';

export default function QuickTest() {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleTest = async () => {
    if (!url) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('http://127.0.0.1:5000/analyze-product', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: url.trim() })
      });

      if (!response.ok) throw new Error("ANALYSIS_TERMINAL_OFFLINE");
      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError("CRITICAL_FAILURE: UNABLE_TO_SCAN_TARGET_NODE");
    } finally {
      setLoading(false);
    }
  };

  const getTagColor = (score) => {
    if (score >= 85) return 'text-red-500 border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.4)]';
    if (score >= 75) return 'text-[#FFB800] border-[#FFB800] shadow-[0_0_15px_rgba(255,184,0,0.4)]';
    return 'text-[#A2FF00] border-[#A2FF00] shadow-[0_0_15px_rgba(162,255,0,0.4)]';
  };

  return (
    <section id="quicktest" className="min-h-screen w-screen flex flex-col justify-center items-center px-10 relative bg-transparent py-20">
      <h2 className="absolute text-[15vw] font-black text-white opacity-5 select-none tracking-tighter uppercase pointer-events-none">DIAGNOSTIC</h2>
      
      <div className="z-10 w-full max-w-4xl bg-black/60 backdrop-blur-2xl border-t-8 border-[#A2FF00] p-12 shadow-2xl">
        <h3 className="text-[#A2FF00] text-4xl font-black font-['Orbitron'] mb-4 tracking-widest uppercase">
          UNIVERSAL_SCANNER
        </h3>
        <p className="text-white/40 font-mono text-sm mb-8 uppercase tracking-widest">
          Estimate low-demand risk across Amazon, Flipkart, & Meesho via public metadata.
        </p>

        <div className="flex flex-col md:flex-row gap-4 mb-10">
          <input 
            type="text"
            placeholder="ENTER_PRODUCT_URL_FOR_ANALYSIS"
            className="flex-1 bg-white/5 border border-white/10 p-5 text-white font-mono focus:border-[#A2FF00] outline-none transition-all"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <button 
            onClick={handleTest}
            disabled={loading}
            className="bg-[#A2FF00] text-black font-black px-10 py-5 uppercase tracking-widest hover:bg-white transition-all disabled:opacity-50"
          >
            {loading ? 'EXECUTING_SCAN...' : 'RUN_DIAGNOSTICS'}
          </button>
        </div>

        {error && <div className="mb-6 p-4 border border-red-500 text-red-500 font-mono text-sm animate-pulse">{error}</div>}

        {result && (
          <div className="space-y-10 border-t border-white/10 pt-10 animate-in fade-in slide-in-from-bottom-4">
            {/* Product Meta Data */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <span className="text-white/40 font-mono text-xs block mb-2 uppercase">Subject_Identification</span>
                <h4 className="text-2xl font-bold text-white uppercase leading-tight">{result.product_name}</h4>
                <p className="text-xs text-[#A2FF00] font-mono mt-2 uppercase">Source_Protocol: {result.name_source}</p>
              </div>
              <div className="flex flex-col md:items-end">
                <span className="text-white/40 font-mono text-xs block mb-2 uppercase">Market_Metrics</span>
                <p className="text-3xl font-black text-white">{result.rating} <span className="text-[#A2FF00] text-sm">STARS</span></p>
                <p className="text-xl text-white/60 font-mono uppercase">Value: ₹{result.price || 'RESTRICTED'}</p>
              </div>
            </div>

            {/* Demand Score Progress */}
            <div className="bg-white/5 p-8 border-l-4 border-[#A2FF00]">
               <div className="flex justify-between items-end mb-4">
                  <span className="text-white font-black font-['Orbitron'] tracking-tighter uppercase text-xl">Low_Demand_Risk_Index</span>
                  <span className={`text-4xl font-black italic ${getTagColor(result.low_demand_score)}`}>{result.low_demand_score}%</span>
               </div>
               <div className="w-full h-4 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#A2FF00] transition-all duration-1000 shadow-[0_0_20px_#A2FF00]" 
                    style={{ width: `${result.low_demand_score}%` }} 
                  />
               </div>
               <p className="mt-4 text-[10px] text-white/20 font-mono uppercase leading-relaxed">
                  ⚠️ Estimated risk score generated via algorithmic metadata synthesis. System accuracy dependent on retail node transparency.
               </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}