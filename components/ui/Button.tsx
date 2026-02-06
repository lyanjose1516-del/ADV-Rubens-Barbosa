import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'whatsapp';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false,
  className = '',
  ...props 
}) => {
  // Base styles
  const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-gold disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden";
  
  const variants = {
    // Primary: Solid Gold with Black text (or White, but Black on Gold is more legible/premium)
    primary: "bg-brand-gold hover:bg-brand-gold-light text-black shadow-lg shadow-brand-gold/20 border border-transparent font-semibold",
    
    // Secondary: Deep Black with Gold Text (Replaces Blue)
    secondary: "bg-brand-black hover:bg-brand-dark text-brand-gold shadow-lg shadow-black/40 border border-brand-gold/20",
    
    // Outline: Gold Border, Gold Text
    outline: "bg-transparent border border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-black",
    
    // WhatsApp: Kept Standard or Muted. Sticking to standard for conversion, but can be gold if strictly requested. 
    // Prompt said "Eliminar TODO azul". Green is allowed, but let's make it look premium.
    whatsapp: "bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-lg shadow-green-900/20 border border-transparent"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };

  const width = fullWidth ? "w-full" : "";

  // Animations
  // Pulse for primary CTAs.
  const pulseClass = (variant === 'primary' || variant === 'whatsapp') ? 'motion-safe:animate-pulse-slow' : '';
  
  // Shine effect on hover
  const shineClass = "before:absolute before:inset-0 before:w-full before:h-full before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent before:translate-x-[-100%] hover:before:animate-shine";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${width} ${className} ${pulseClass} ${shineClass}`}
      {...props}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
    </button>
  );
};

export default Button;