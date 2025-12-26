
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import GlowButton from '../components/GlowButton';

const RateUs: React.FC = () => {
  const { user, refreshUser } = useAuth();
  const { addRating } = useData();
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!user || rating === 0) return;
    
    addRating({
      userId: user.id,
      userName: user.name,
      score: rating,
      timestamp: Date.now()
    });
    
    refreshUser();
    setSubmitted(true);
  };

  if (submitted || user?.hasRated) {
    return (
      <div className="pt-32 pb-24 flex items-center justify-center min-h-[70vh]">
        <div className="text-center glass p-16 rounded-[40px] border border-[#39FF14]/20 max-w-lg">
          <div className="w-24 h-24 bg-[#39FF14]/10 rounded-full flex items-center justify-center text-[#39FF14] mx-auto mb-8 neon-glow">
             <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
          </div>
          <h2 className="text-4xl font-black uppercase mb-4 italic">Thank You!</h2>
          <p className="text-gray-400 font-medium">Your feedback helps us make Oryn Server the best platform for editors worldwide.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 max-w-4xl mx-auto px-4">
      <div className="glass p-12 md:p-20 rounded-[50px] border border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#39FF14]/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
        
        <div className="relative z-10 text-center">
          <h1 className="text-5xl font-black uppercase italic tracking-tighter mb-6">
            Rate Your <span className="text-[#39FF14] neon-text">Experience</span>
          </h1>
          <p className="text-gray-400 mb-12 max-w-md mx-auto">
            How are you enjoying the tournament so far? Give us your honest star rating.
          </p>

          <div className="flex justify-center gap-4 mb-16">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onMouseEnter={() => setHover(star)}
                onMouseLeave={() => setHover(0)}
                onClick={() => setRating(star)}
                className={`transition-all duration-300 transform ${
                  (hover || rating) >= star ? 'scale-125' : 'scale-100'
                }`}
              >
                <svg 
                  className={`w-12 h-12 md:w-16 md:h-16 ${
                    (hover || rating) >= star ? 'text-[#39FF14] drop-shadow-[0_0_10px_rgba(57,255,20,0.6)]' : 'text-gray-800'
                  }`} 
                  fill="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                </svg>
              </button>
            ))}
          </div>

          <GlowButton 
            disabled={!user || rating === 0}
            className="px-16"
            onClick={handleSubmit}
          >
            {user ? 'Submit Rating' : 'Login to Rate'}
          </GlowButton>
          
          {!user && (
            <p className="mt-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Google Login Required</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default RateUs;
