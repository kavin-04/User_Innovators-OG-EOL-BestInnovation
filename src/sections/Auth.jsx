import React, { useState } from 'react';

export default function Auth({ onAuthSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAuthError("");

    const endpoint = isLogin ? 'http://127.0.0.1:5000/login' : 'http://127.0.0.1:5000/register';
    
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const result = await response.json();

      if (response.ok) {
        // Persist session in browser
        localStorage.setItem('eol_user', JSON.stringify(result.user));
        onAuthSuccess(result.user);
      } else {
        setAuthError(result.message === "IDENTITY_NOT_FOUND" 
          ? "CRITICAL_ERROR: IDENTITY_NOT_FOUND_IN_EOL_DATABASE" 
          : "ERROR: ACCOUNT_ALREADY_EXISTS");
      }
    } catch (err) {
      setAuthError("SYSTEM_OFFLINE: UNABLE_TO_REACH_AUTH_TERMINAL");
    }
  };

  return (
    <section id="auth" className="min-h-screen w-screen flex flex-col justify-center items-center px-10 relative bg-transparent py-20">
      <h2 className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-black text-white opacity-5 leading-none select-none tracking-tighter pointer-events-none">
        {isLogin ? 'ACCESS' : 'ENROLL'}
      </h2>

      <div className="z-10 w-full max-w-2xl bg-black/60 backdrop-blur-2xl border-t-8 border-[#A2FF00] p-16 shadow-[0_40px_100px_rgba(0,0,0,0.8)]">
        <h3 className="text-[#A2FF00] text-5xl font-black font-['Orbitron'] tracking-tighter uppercase mb-2">
          {isLogin ? 'TERMINAL_LOGIN' : 'CREATE_IDENTITY'}
        </h3>

        {authError && (
          <p className="text-red-500 font-mono text-xs mb-6 animate-pulse bg-red-500/10 p-2 border-l-4 border-red-500">
            {authError}
          </p>
        )}

        <form className="space-y-6" onSubmit={handleSubmit}>
          <input 
            type="email" 
            placeholder="EMAIL_ADDRESS" 
            required
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-white/5 border border-white/10 p-5 text-white font-mono focus:border-[#A2FF00] outline-none" 
          />
          <input 
            type="password" 
            placeholder="PASSWORD" 
            required
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-white/5 border border-white/10 p-5 text-white font-mono focus:border-[#A2FF00] outline-none" 
          />

          <button type="submit" className="w-full bg-[#A2FF00] text-black font-black py-6 text-xl uppercase tracking-widest hover:bg-white transition-all">
            {isLogin ? 'AUTHORIZE_ACCESS' : 'INITIALIZE_ENROLLMENT'}
          </button>
        </form>

        <button onClick={() => { setIsLogin(!isLogin); setAuthError(""); }} className="w-full mt-8 text-white/40 hover:text-[#A2FF00] font-mono text-sm uppercase">
          {isLogin ? "> Initialize New Signup" : "> Bypass to Login"}
        </button>
      </div>
    </section>
  );
}