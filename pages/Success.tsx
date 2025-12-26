
import React from 'react';
import { Link } from 'react-router-dom';
import GlowButton from '../components/GlowButton';

const Success: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center pt-20">
      <div className="text-center glass p-12 md:p-20 rounded-[50px] border border-[#39FF14]/30 max-w-2xl mx-4">
        <div className="w-24 h-24 bg-[#39FF14] rounded-full flex items-center justify-center text-black mx-auto mb-10 shadow-[0_0_40px_rgba(57,255,20,0.4)]">
           <svg className="w-14 h-14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" /></svg>
        </div>
        <h1 className="text-6xl font-black uppercase italic tracking-tighter mb-6">DONE</h1>
        <p className="text-gray-400 text-xl font-medium mb-12">
          Your transaction has been recorded. If your votes are not applied within 24 hours, please contact us.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <GlowButton 
            className="px-10"
            onClick={() => window.open('https://t.me/oryn179', '_blank')}
          >
            INBOX ADMIN
          </GlowButton>
          <Link to="/">
            <GlowButton type="outline" className="px-10 w-full sm:w-auto">
              Back Home
            </GlowButton>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Success;
