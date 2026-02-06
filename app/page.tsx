"use client";

import { useState, useEffect } from "react";
import FairyScene from "@/components/FairyModel";

export default function Home() {
  const [hasStarted, setHasStarted] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [stars, setStars] = useState<{ top: string; left: string; size: string; duration: string }[]>([]);

  useEffect(() => {
    const data = [...Array(20)].map(() => ({
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: `${Math.random() * 3}px`,
      duration: `${2 + Math.random() * 3}s`
    }));
    
    requestAnimationFrame(() => setStars(data));
  }, []);

  const handleStart = () => {
    setIsExiting(true);
    setTimeout(() => setHasStarted(true), 1000);
  };

  const onSceneLoaded = () => {
    requestAnimationFrame(() => setIsLoaded(true));
  };

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-black">
      {!hasStarted && (
        <div className={`absolute inset-0 z-50 flex flex-col items-center justify-center transition-opacity duration-1000 ${isExiting ? 'opacity-0' : 'opacity-100'}`}>
          <div className="text-center px-4">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500">
              L&apos;Univers de Ronron
            </h1>
            
            {!isLoaded ? (
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 border-4 border-t-pink-500 border-r-purple-500 border-b-cyan-500 border-l-transparent rounded-full animate-spin mb-4" />
                <p className="text-gray-400 animate-pulse">Chargement...</p>
              </div>
            ) : (
              <div className="animate-fade-in">
                <p className="text-gray-400 text-lg md:text-xl mb-10 max-w-md mx-auto">
                  Prêt pour un voyage à travers les étoiles ?
                </p>
                <button
                  onClick={handleStart}
                  className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-white font-semibold text-lg transition-all active:scale-95 animate-glow"
                >
                  Entrer
                </button>
              </div>
            )}
          </div>
          
          <div className="absolute inset-0 pointer-events-none opacity-30">
            {stars.map((star, i) => (
              <div 
                key={i}
                className="absolute rounded-full bg-white"
                style={{
                  top: star.top,
                  left: star.left,
                  width: star.size,
                  height: star.size,
                  animation: `pulse ${star.duration} infinite`
                }}
              />
            ))}
          </div>
        </div>
      )}

      <div className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${hasStarted ? 'opacity-100' : 'opacity-40'}`}>
        <FairyScene onLoaded={onSceneLoaded} />
      </div>
    </main>
  );
}