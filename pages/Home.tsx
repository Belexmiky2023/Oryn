
import React, { useState, useEffect } from 'react';
import GlowButton from '../components/GlowButton';
import { TOURNAMENT_END_DATE } from '../constants';

const Home: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0, hours: 0, minutes: 0, seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = TOURNAMENT_END_DATE - now;

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#39FF14]/10 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] bg-[#39FF14]/5 rounded-full blur-[80px]"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter leading-none italic uppercase">
            Master the <span className="text-[#39FF14] neon-text">Timeline</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-12 font-medium">
            Exclusively for the elite video editing community. Show your skills, win the prizes, become a legend.
          </p>

          {/* Countdown */}
          <div className="grid grid-cols-4 gap-4 max-w-2xl mx-auto mb-16">
            {Object.entries(timeLeft).map(([unit, value]) => (
              <div key={unit} className="glass p-4 rounded-xl border border-[#39FF14]/20">
                <div className="text-3xl md:text-5xl font-black text-[#39FF14] neon-text font-mono">
                  {value.toString().padStart(2, '0')}
                </div>
                <div className="text-[10px] md:text-xs uppercase tracking-widest text-gray-500 font-bold mt-1">
                  {unit}
                </div>
              </div>
            ))}
          </div>

          <GlowButton 
            className="text-lg py-4 px-10 mx-auto"
            onClick={() => window.open('https://forms.gle/UWnLvPZRE4Q2kKS96', '_blank')}
          >
            Register Here
          </GlowButton>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl font-black uppercase italic tracking-tighter">
              Want to register and want to see your edit and want to win?
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Oryn Server is not just a competition; it's a showcase of creativity. Join hundreds of editors competing for the top spot. Professional judging and community voting ensure the best of the best rise to the top.
            </p>
            <div className="pt-4">
               <GlowButton 
                type="outline"
                onClick={() => window.open('https://forms.gle/UWnLvPZRE4Q2kKS96', '_blank')}
              >
                Join the Tournament
              </GlowButton>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-video glass rounded-2xl overflow-hidden border border-[#39FF14]/30 shadow-2xl group cursor-pointer">
              <img 
                src="https://picsum.photos/seed/tournament/1200/675" 
                alt="Tournament Trailer" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full border-2 border-[#39FF14] flex items-center justify-center text-[#39FF14] hover:scale-110 transition-transform">
                  <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#39FF14]/20 rounded-full blur-3xl"></div>
          </div>
        </div>
      </section>

      {/* Prize Section */}
      <section className="py-24 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black uppercase italic text-[#39FF14] neon-text">The Rewards</h2>
            <p className="text-gray-500 mt-2 font-bold tracking-widest uppercase">Premium prizes for top performers</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass p-8 rounded-3xl border-2 border-yellow-500/20 relative group overflow-hidden">
               <div className="absolute -top-10 -right-10 w-40 h-40 bg-yellow-500/5 rounded-full blur-3xl"></div>
               <div className="text-yellow-500 font-mono text-sm mb-4 tracking-widest">1ST PLACE</div>
               <h3 className="text-3xl font-black uppercase mb-4">Ultimate Setup</h3>
               <p className="text-gray-400 mb-6">AE Scripts Bundle + $500 Cash + Premium Role</p>
               <img src="https://picsum.photos/seed/prize1/400/300" className="w-full rounded-xl grayscale group-hover:grayscale-0 transition-all duration-500" />
            </div>
            <div className="glass p-8 rounded-3xl border-2 border-gray-400/20 relative group overflow-hidden transform md:scale-110 z-10">
               <div className="absolute -top-10 -right-10 w-40 h-40 bg-gray-400/5 rounded-full blur-3xl"></div>
               <div className="text-gray-400 font-mono text-sm mb-4 tracking-widest">2ND PLACE</div>
               <h3 className="text-3xl font-black uppercase mb-4">Editor Core</h3>
               <p className="text-gray-400 mb-6">Plugin Pack + $250 Cash + Custom Badge</p>
               <img src="https://picsum.photos/seed/prize2/400/300" className="w-full rounded-xl grayscale group-hover:grayscale-0 transition-all duration-500" />
            </div>
            <div className="glass p-8 rounded-3xl border-2 border-orange-700/20 relative group overflow-hidden">
               <div className="absolute -top-10 -right-10 w-40 h-40 bg-orange-700/5 rounded-full blur-3xl"></div>
               <div className="text-orange-700 font-mono text-sm mb-4 tracking-widest">3RD PLACE</div>
               <h3 className="text-3xl font-black uppercase mb-4">Starter Pro</h3>
               <p className="text-gray-400 mb-6">Asset Pack + $100 Cash</p>
               <img src="https://picsum.photos/seed/prize3/400/300" className="w-full rounded-xl grayscale group-hover:grayscale-0 transition-all duration-500" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
