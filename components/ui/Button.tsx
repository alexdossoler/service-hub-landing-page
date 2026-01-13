import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'gold' | 'outline';
  fullWidth?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  fullWidth = false, 
  children, 
  className = '',
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center px-6 py-3 border text-base font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "border-transparent text-brand-gold bg-gradient-to-r from-red-900 to-red-700 hover:from-red-800 hover:to-red-600 focus:ring-red-900 shadow-glow-red uppercase tracking-wide font-bold",
    secondary: "border-transparent text-white bg-neutral-800 hover:bg-neutral-700 focus:ring-neutral-500",
    gold: "border-transparent text-black bg-brand-gold hover:bg-brand-goldHover focus:ring-yellow-500 font-bold",
    outline: "border-brand-gold text-brand-gold bg-transparent hover:bg-brand-gold/10 focus:ring-brand-gold",
  };

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${widthClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};