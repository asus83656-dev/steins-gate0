
import React, { useState, useEffect, useCallback } from 'react';
import { WorldlineType, WorldlineData } from './types';
import { WORLDLINES } from './constants';
import { fetchMemoryFragment } from './services/gemini';
import NixieTube from './components/NixieTube';
import GlitchTitle from './components/GlitchTitle';
import { Cpu, Wind, BookOpen, Radio, AlertCircle, RefreshCw } from 'lucide-react';

const App: React.FC = () => {
  const [currentWorldline, setCurrentWorldline] = useState<WorldlineType>(WorldlineType.ALPHA);
  const [okabeMemory, setOkabeMemory] = useState<string>('Loading fragment...');
  const [kurisuMemory, setKurisuMemory] = useState<string>('Loading fragment...');
  const [isLoading, setIsLoading] = useState(false);
  const [isReadingSteiner, setIsReadingSteiner] = useState(false);

  const worldlineData = WORLDLINES[currentWorldline];

  const updateMemories = useCallback(async (type: WorldlineType) => {
    setIsLoading(true);
    const [okabe, kurisu] = await Promise.all([
      fetchMemoryFragment(type, 'OKABE'),
      fetchMemoryFragment(type, 'KURISU')
    ]);
    setOkabeMemory(okabe);
    setKurisuMemory(kurisu);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    updateMemories(currentWorldline);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleWorldlineChange = (type: WorldlineType) => {
    if (type === currentWorldline) return;
    
    setIsReadingSteiner(true);
    setTimeout(() => {
      setCurrentWorldline(type);
      updateMemories(type);
      setTimeout(() => setIsReadingSteiner(false), 500);
    }, 300);
  };

  return (
    <div className={`min-h-screen transition-colors duration-1000 bg-black text-gray-300 pb-20`}>
      {/* Reading Steiner Effect Overlay */}
      {isReadingSteiner && (
        <div className="fixed inset-0 z-[100] bg-white mix-blend-difference animate-pulse pointer-events-none" />
      )}

      {/* Header / Divergence Meter */}
      <header className="sticky top-0 z-40 bg-black/80 backdrop-blur-md border-b border-gray-800 p-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <Radio className="text-amber-600 animate-pulse" size={24} />
          <h1 className="text-xl font-bold tracking-widest digital-font text-amber-600">
            PROJECT STEINS
          </h1>
        </div>
        
        <div className="flex flex-col items-center">
          <span className="text-[10px] uppercase tracking-[0.3em] mb-2 opacity-50">Attractor Field Value</span>
          <NixieTube value={worldlineData.divergence} />
        </div>

        <nav className="flex items-center space-x-2">
          {Object.keys(WORLDLINES).map((key) => (
            <button
              key={key}
              onClick={() => handleWorldlineChange(key as WorldlineType)}
              className={`
                px-4 py-2 text-xs border transition-all duration-300 rounded
                ${currentWorldline === key 
                  ? 'border-amber-600 text-amber-600 bg-amber-600/10' 
                  : 'border-gray-700 text-gray-500 hover:border-gray-500'}
              `}
            >
              {key}
            </button>
          ))}
        </nav>
      </header>

      <main className="max-w-5xl mx-auto px-6 pt-12 space-y-32">
        {/* Section 1: Intro */}
        <section className="text-center space-y-8 animate-in fade-in duration-1000">
          <div className="inline-block p-1 border-y border-amber-600/30">
            <span className="text-[10px] uppercase tracking-widest">Scientific Report #001: Convergence</span>
          </div>
          <GlitchTitle text="The Crossing of Fates" className="text-5xl md:text-7xl serif-font italic font-light" />
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed italic">
            "The universe has a beginning, but it has no end. — Infinite. Stars, too, have a beginning, but their own power results in their destruction. — Finite."
          </p>
          <div className="flex justify-center">
            <div className="w-px h-24 bg-gradient-to-b from-amber-600 to-transparent"></div>
          </div>
        </section>

        {/* Section 2: Okabe's Perspective */}
        <section className="grid md:grid-cols-2 gap-12 items-center">
          <div className={`p-8 border-l-2 ${worldlineData.color} bg-white/5 space-y-6 transition-all duration-700`}>
            <div className="flex items-center space-x-3 text-amber-600">
              <Cpu size={20} />
              <span className="uppercase text-xs tracking-widest">Observer's Log</span>
            </div>
            <h2 className="text-3xl serif-font font-bold">The Solitude of Reading Steiner</h2>
            <div className="relative">
              <p className="text-gray-400 leading-relaxed min-h-[100px]">
                {isLoading ? "Synchronizing with attractor field..." : `"${okabeMemory}"`}
              </p>
            </div>
            <div className="pt-4 text-xs opacity-50 italic">
              — Rintaro Okabe, wandering the sea of time.
            </div>
          </div>
          <div className="relative aspect-square bg-gray-900 rounded-full overflow-hidden group">
            <img 
              src="https://picsum.photos/seed/okabe/800/800" 
              alt="Lab" 
              className="object-cover w-full h-full grayscale opacity-40 group-hover:opacity-60 transition-opacity duration-700"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-3/4 h-3/4 border border-white/10 rounded-full animate-spin-slow"></div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
          </div>
        </section>

        {/* Section 3: Kurisu's Perspective */}
        <section className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 relative aspect-square bg-gray-900 rounded overflow-hidden">
             <img 
              src="https://picsum.photos/seed/kurisu/800/800" 
              alt="Equation" 
              className="object-cover w-full h-full opacity-30 scale-110"
            />
             <div className="absolute inset-0 flex items-center justify-center flex-col space-y-2">
                <div className="w-48 h-px bg-white/20"></div>
                <div className="w-32 h-px bg-white/10"></div>
             </div>
          </div>
          <div className={`order-1 md:order-2 p-8 border-r-2 ${worldlineData.color} bg-white/5 space-y-6 text-right transition-all duration-700`}>
            <div className="flex items-center justify-end space-x-3 text-red-500">
              <span className="uppercase text-xs tracking-widest">Experimental Proof</span>
              <BookOpen size={20} />
            </div>
            <h2 className="text-3xl serif-font font-bold">The Ghost of a Formula</h2>
            <div className="relative">
              <p className="text-gray-400 leading-relaxed min-h-[100px]">
                {isLoading ? "Calculating probability of existence..." : `"${kurisuMemory}"`}
              </p>
            </div>
            <div className="pt-4 text-xs opacity-50 italic">
              — Makise Kurisu, a fleeting memory in a cold world.
            </div>
          </div>
        </section>

        {/* Section 4: Interactive Element */}
        <section className="py-20 bg-gray-900/50 rounded-2xl border border-white/5 overflow-hidden relative">
          <div className="max-w-3xl mx-auto px-8 space-y-12 text-center relative z-10">
            <h3 className="text-2xl font-bold uppercase tracking-widest flex items-center justify-center space-x-4">
              <AlertCircle className="text-amber-600" />
              <span>Divergence Manipulation</span>
            </h3>
            <p className="text-gray-400">
              Shift the slider to simulate the moment of divergence. 
              Observe how the worldline adjusts its convergence point.
            </p>
            
            <div className="space-y-4">
              <input 
                type="range" 
                min="0" 
                max="2" 
                step="1"
                value={currentWorldline === WorldlineType.ALPHA ? 0 : currentWorldline === WorldlineType.BETA ? 1 : 2}
                onChange={(e) => {
                  const val = parseInt(e.target.value);
                  const map = [WorldlineType.ALPHA, WorldlineType.BETA, WorldlineType.STEINS_GATE];
                  handleWorldlineChange(map[val]);
                }}
                className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-amber-600"
              />
              <div className="flex justify-between text-[10px] uppercase tracking-tighter opacity-50">
                <span>Alpha</span>
                <span>Beta</span>
                <span>Steins Gate</span>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 pt-10">
              <div className="p-4 bg-black/40 rounded border border-white/5">
                <div className="text-[10px] text-amber-600 mb-1">CURRENT ATTR. FIELD</div>
                <div className="font-bold digital-font">{currentWorldline}</div>
              </div>
              <div className="p-4 bg-black/40 rounded border border-white/5">
                <div className="text-[10px] text-amber-600 mb-1">STABILITY</div>
                <div className="font-bold digital-font">{currentWorldline === WorldlineType.STEINS_GATE ? 'UNKNOWN' : 'FIXED'}</div>
              </div>
              <div className="p-4 bg-black/40 rounded border border-white/5">
                <div className="text-[10px] text-amber-600 mb-1">OBSERVER</div>
                <div className="font-bold digital-font">ACTIVE</div>
              </div>
            </div>
          </div>
          {/* Subtle background circuit animation placeholder */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-900/20 via-transparent to-transparent"></div>
          </div>
        </section>

        {/* Section 5: Ending */}
        <section className="text-center py-24 space-y-12">
          <div className="flex justify-center">
            <Wind className="text-gray-600 animate-bounce" />
          </div>
          <h2 className="text-4xl md:text-5xl serif-font italic">
            "No one knows what the future holds. That's why its potential is infinite."
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Even if we are across different worldlines, even if our memories are erased by the shifting divergence, 
            the feelings we shared in that single laboratory remain etched into the fabric of the universe.
          </p>
          
          <div className="pt-12">
            <button 
              onClick={() => handleWorldlineChange(WorldlineType.STEINS_GATE)}
              className="group relative px-8 py-3 overflow-hidden font-bold transition-all duration-300 border border-amber-600 hover:text-black"
            >
              <div className="absolute inset-0 w-0 bg-amber-600 transition-all duration-300 group-hover:w-full -z-10"></div>
              REACH STEINS GATE
            </button>
          </div>
        </section>
      </main>

      <footer className="mt-20 border-t border-gray-800 py-10 text-center">
        <div className="text-[10px] uppercase tracking-[0.4em] text-gray-600">
          El Psy Kongroo
        </div>
        <div className="mt-4 flex justify-center space-x-6">
          <button 
            onClick={() => updateMemories(currentWorldline)} 
            className="text-gray-500 hover:text-amber-600 transition-colors flex items-center space-x-2 text-xs"
          >
            <RefreshCw size={14} className={isLoading ? 'animate-spin' : ''} />
            <span>Recalculate Fragments</span>
          </button>
        </div>
      </footer>
    </div>
  );
};

export default App;
