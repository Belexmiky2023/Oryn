
import React, { useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { GOOGLE_CLIENT_ID } from '../constants';
import GlowButton from '../components/GlowButton';

// Fix: Add window.google to the global Window interface to resolve TypeScript errors
declare global {
  interface Window {
    google: any;
  }
}

const Vote: React.FC = () => {
  const { user, login, refreshUser } = useAuth();
  const { editors, addVote } = useData();
  const googleBtnRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!user && googleBtnRef.current) {
      window.google?.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: login,
      });
      window.google?.accounts.id.renderButton(googleBtnRef.current, {
        theme: 'filled_black',
        size: 'large',
        shape: 'pill',
        width: 250,
      });
    }
  }, [user, login]);

  const handleVote = (editorId: string) => {
    if (!user) return;
    if (user.hasVoted) return;

    addVote(editorId, user.id);
    refreshUser();
  };

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-black uppercase italic tracking-tighter mb-4">
          Community <span className="text-[#39FF14] neon-text">Vote</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto font-medium">
          Choose your favorite editor. You can only vote once. Make it count.
        </p>

        {!user && (
          <div className="mt-12 p-10 glass rounded-3xl border border-[#39FF14]/20 inline-block">
            <h3 className="text-2xl font-bold mb-6 uppercase">Login to Vote</h3>
            <div ref={googleBtnRef} className="flex justify-center"></div>
          </div>
        )}

        {user && user.hasVoted && (
          <div className="mt-8 p-4 bg-[#39FF14]/10 border border-[#39FF14]/30 rounded-xl inline-flex items-center gap-2">
            <svg className="w-6 h-6 text-[#39FF14]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            <span className="font-bold text-[#39FF14] uppercase tracking-wider">You have already voted!</span>
          </div>
        )}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
        {editors.map((editor) => (
          <div 
            key={editor.id} 
            className={`glass rounded-3xl overflow-hidden border transition-all duration-500 group ${
              user?.votedFor === editor.id 
                ? 'border-[#39FF14] ring-2 ring-[#39FF14]/20 shadow-[0_0_30px_rgba(57,255,20,0.1)]' 
                : 'border-white/10 hover:border-white/30'
            }`}
          >
            <div className="aspect-video relative overflow-hidden">
              <img 
                src={editor.thumbnailUrl} 
                alt={editor.name} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 flex items-center gap-3">
                <div className="p-4 bg-black/80 backdrop-blur-md rounded-2xl border border-white/10">
                   <div className="text-xs uppercase font-bold text-gray-500 tracking-widest">Total Votes</div>
                   <div className="text-2xl font-black text-[#39FF14] neon-text">{editor.votes}</div>
                </div>
              </div>
            </div>
            
            <div className="p-8 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-3xl font-black uppercase italic tracking-tighter mb-1">{editor.name}</h3>
                <p className="text-gray-500 font-bold text-xs uppercase tracking-widest">Advanced Compositing Expert</p>
              </div>
              
              <GlowButton
                disabled={!user || user.hasVoted}
                type={user?.votedFor === editor.id ? 'primary' : 'outline'}
                className="w-40"
                onClick={() => handleVote(editor.id)}
              >
                {user?.votedFor === editor.id ? 'Voted' : (user?.hasVoted ? 'Locked' : 'Vote Now')}
              </GlowButton>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Vote;
