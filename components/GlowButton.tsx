
import React from 'react';

interface GlowButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  type?: 'primary' | 'secondary' | 'outline';
  disabled?: boolean;
}

const GlowButton: React.FC<GlowButtonProps> = ({ 
  children, 
  onClick, 
  className = "", 
  type = 'primary',
  disabled = false
}) => {
  const baseStyles = "px-6 py-3 rounded-lg font-bold transition-all duration-300 transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 uppercase tracking-wider text-sm";
  
  const variants = {
    primary: "bg-[#39FF14] text-black hover:bg-[#32e012] neon-glow",
    secondary: "bg-white text-black hover:bg-gray-200 shadow-lg",
    outline: "bg-transparent text-[#39FF14] border-2 border-[#39FF14] hover:bg-[#39FF14] hover:text-black"
  };

  return (
    <button 
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[type]} ${className}`}
    >
      {children}
    </button>
  );
};

export default GlowButton;
