
import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit';
  variant?: 'primary' | 'outline' | 'gold';
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  type = 'button', 
  variant = 'primary', 
  className = '' 
}) => {
  const baseStyles = "px-8 py-3 rounded-full font-medium transition-all duration-300 transform hover:-translate-y-1 active:scale-95 text-sm tracking-wider uppercase";
  
  const variants = {
    primary: "bg-[#2D5A27] text-white hover:bg-[#1e3d1a] shadow-lg hover:shadow-zen-green/20",
    outline: "border-2 border-[#2D5A27] text-[#2D5A27] hover:bg-[#2D5A27] hover:text-white",
    gold: "bg-[#D4AF37] text-white hover:bg-[#b8962e] shadow-lg",
  };

  return (
    <button 
      type={type} 
      onClick={onClick} 
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
