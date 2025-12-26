
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { GIFT_PACKAGES } from '../constants';
import GlowButton from '../components/GlowButton';

const Gift: React.FC = () => {
  const { user } = useAuth();
  const { addTransaction } = useData();
  const navigate = useNavigate();
  const [selectedPkg, setSelectedPkg] = useState<string | null>(null);

  const handleConfirm = () => {
    if (!user || !selectedPkg) return;

    const pkg = GIFT_PACKAGES.find(p => p.id === selectedPkg);
    if (!pkg) return;

    addTransaction({
      id: Math.random().toString(36).substr(2, 9),
      userId: user.id,
      userName: user.name,
      package: pkg.name,
      status: 'pending',
      timestamp: Date.now()
    });

    navigate('/success');
  };

  return (
    <div className="pt-32 pb-24 max-w-5xl mx-auto px-4">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-black uppercase italic tracking-tighter mb-4">
          Gift <span className="text-[#39FF14] neon-text">Votes</span>
        </h1>
        <p className="text-gray-400 max-w-xl mx-auto">
          Support your favorite creators by gifting extra votes. Each gift helps the editor climb the leaderboard.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-16">
        {GIFT_PACKAGES.map((pkg) => (
          <div 
            key={pkg.id}
            onClick={() => setSelectedPkg(pkg.id)}
            className={`p-10 rounded-3xl border-2 transition-all cursor-pointer group ${
              selectedPkg === pkg.id 
                ? 'bg-[#39FF14]/10 border-[#39FF14] shadow-[0_0_40px_rgba(57,255,20,0.1)]' 
                : 'glass border-white/10 hover:border-[#39FF14]/50'
            }`}
          >
            <div className="flex justify-between items-start mb-8">
              <div>
                 <h3 className="text-4xl font-black uppercase italic text-white group-hover:text-[#39FF14] transition-colors">{pkg.votes} Votes</h3>
                 <p className="text-gray-400 font-bold uppercase tracking-widest mt-1">Package Name: {pkg.name}</p>
              </div>
              <div className="w-12 h-12 bg-[#39FF14]/20 rounded-full flex items-center justify-center text-[#39FF14]">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
              </div>
            </div>
            
            <div className="text-2xl font-mono font-bold text-gray-300">
               PRICE: <span className="text-[#39FF14]">{pkg.price}</span>
            </div>
          </div>
        ))}
      </div>

      {selectedPkg && (
        <div className="glass p-10 rounded-3xl border border-[#39FF14]/30 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex flex-col md:flex-row items-center gap-8">
             <div className="flex-1">
                <h4 className="text-2xl font-black uppercase italic mb-4">Payment Instructions</h4>
                <p className="text-gray-400 mb-6">
                  To complete your purchase, send the required stars to our Telegram admin.
                  Your votes will be applied once verified.
                </p>
                <div className="bg-black/50 p-4 rounded-xl border border-white/5 font-mono text-sm mb-6">
                  Telegram: <span className="text-[#39FF14]">@Oryn179</span><br/>
                  Message: "Oryn Gift - {GIFT_PACKAGES.find(p => p.id === selectedPkg)?.name}"
                </div>
             </div>
             <div className="flex flex-col gap-4 w-full md:w-auto">
                <GlowButton 
                  className="w-full md:w-64"
                  onClick={() => window.open('https://t.me/oryn179', '_blank')}
                >
                  Pay Here
                </GlowButton>
                <GlowButton 
                  type="outline"
                  className="w-full md:w-64"
                  onClick={handleConfirm}
                  disabled={!user}
                >
                  {user ? 'Confirm Payment' : 'Login to Confirm'}
                </GlowButton>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gift;
