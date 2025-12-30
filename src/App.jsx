import React, { Suspense, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ScrollControls, Scroll, Sparkles, useScroll } from '@react-three/drei';
import * as THREE from 'three';

// Components
import Navbar from './components/ui/Navbar';
import Avatar from './components/3d/Avatar';
import EnvironmentObjects from './components/3d/Environment';

// Sections
import Hero from './sections/Hero';
import Auth from './sections/Auth'; 
import MarketPulse from './sections/MarketPulse';
import Architect from './sections/Architect';
import QuickTest from './sections/QuickTest'; // New Section
import Contact from './sections/Contact';

function VoiceController({ isAuthenticated, hasInteracted }) {
  const scroll = useScroll();
  const lastSection = useRef(""); 

  const playEOLVoice = (text) => {
    if (!hasInteracted) return;
    window.speechSynthesis.cancel(); 
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9; 
    utterance.pitch = 0.8; 
    window.speechSynthesis.speak(utterance);
  };

  const getSectionFromOffset = (offset) => {
    if (offset < 0.05) return "hero";
    if (offset > 0.12 && offset < 0.18) return "auth";
    if (isAuthenticated && offset > 0.35 && offset < 0.45) return "market";
    if (isAuthenticated && offset > 0.60 && offset < 0.70) return "architect";
    if (isAuthenticated && offset > 0.75 && offset < 0.85) return "quicktest"; // New Voice Trigger
    if (isAuthenticated && offset > 0.92) return "contact";
    return "";
  };

  const triggerVoiceLine = (section) => {
    switch (section) {
      case "hero":
        playEOLVoice('Hi, I am Mr. EOL, your digital partner here to assist you throughout the entire EOL website application Scroll further to access the entire website');
        break;
      case "auth":
        playEOLVoice('Identification required. Please bypass the security terminal');
        break;
      case "market":
        playEOLVoice('Market health synchronized. Detecting stagnant inventory patterns');
        break;
      case "architect":
        playEOLVoice('Architect Portal active. Sunset Protocol is ready for execution');
        break;
      case "quicktest":
        playEOLVoice('Live Scanner ready. Input a retail URL for immediate decay analysis');
        break;
      case "contact":
        playEOLVoice('Hello. The full EOL Team is present. I am Mr. EOL, your digital partner here to provide comprehensive assistance across the entire EOL website application');
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    if (hasInteracted) {
      const currentSection = getSectionFromOffset(scroll.offset);
      if (currentSection) {
        lastSection.current = currentSection;
        triggerVoiceLine(currentSection);
      }
    }
  }, [hasInteracted]);

  useFrame(() => {
    const offset = scroll.offset;
    const currentSection = getSectionFromOffset(offset);
    if (currentSection !== "" && currentSection !== lastSection.current) {
      lastSection.current = currentSection;
      triggerVoiceLine(currentSection);
    }
  });

  return null;
}

function SceneManager() {
  const scroll = useScroll();
  const lightRef = useRef();
  useFrame((state) => {
    const offset = scroll.offset; 
    const startColor = new THREE.Color('#A2FF00');
    const endColor = new THREE.Color('#FF3300');
    const currentColor = new THREE.Color().lerpColors(startColor, endColor, offset);
    if (lightRef.current) {
      lightRef.current.color.copy(currentColor);
      lightRef.current.position.y = 10 - (offset * 20);
      lightRef.current.intensity = 8 + (offset * 10);
    }
    state.scene.fog.color.setRGB(0.04, 0.04, 0.06); 
  });
  return (
    <>
      <spotLight ref={lightRef} position={[5, 10, 10]} angle={0.3} penumbra={1} intensity={8} castShadow />
      <Avatar /> 
      <EnvironmentObjects />
      <Sparkles count={200} scale={20} size={2} speed={0.5} color="#A2FF00" />
    </>
  );
}

function App() {
  const [user, setUser] = useState(null);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('eol_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) { console.error(e); }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('eol_user'); 
    setUser(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const initializeSystem = () => setHasInteracted(true);

  return (
    <div className="h-screen w-full bg-[#0A0A0F]">
      <Navbar user={user} onLogout={handleLogout} />
      
      {!hasInteracted && (
        <button 
          onClick={initializeSystem}
          className="fixed bottom-10 right-10 z-[100] border-2 border-[#A2FF00] p-4 px-6 text-[#A2FF00] font-black tracking-widest uppercase hover:bg-[#A2FF00] hover:text-black transition-all group"
        >
          <span className="w-3 h-3 bg-[#A2FF00] rounded-full animate-ping mr-3 inline-block" />
          CLICK_HERE_ACCESS_ME
        </button>
      )}

      <Canvas shadows camera={{ position: [0, 0, 5], fov: 60}} dpr={[1, 2]}>
        <color attach="background" args={['#0A0A0F']} />
        <fog attach="fog" args={['#0A0A0F', 5, 20]} />
        <ambientLight intensity={1.5} /> 
        <Suspense fallback={null}>
          {/* Increased pages to 16 for new section */}
          <ScrollControls pages={user ? 16 : 6} damping={0.2}>
            <SceneManager /> 
            <VoiceController isAuthenticated={!!user} hasInteracted={hasInteracted} />
            <Scroll html>
              <main className="w-screen flex flex-col">
                <Hero />
                <div className="h-[100vh] pointer-events-none" />
                <Auth onAuthSuccess={(userData) => setUser(userData)} />
                {user && (
                  <>
                    <div className="h-[100vh] pointer-events-none" />
                    <MarketPulse />
                    <div className="h-[100vh] pointer-events-none" />
                    <Architect />
                    <div className="h-[100vh] pointer-events-none" />
                    {/* NEW SECTION INSERTED HERE */}
                    <QuickTest />
                    <div className="h-[100vh] pointer-events-none" />
                    <Contact />
                  </>
                )}
              </main>
            </Scroll>
          </ScrollControls>
        </Suspense>
      </Canvas>
    </div>
  );
}

export default App;