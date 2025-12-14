import React from 'react';

export const CyberCard: React.FC<{ 
  children: React.ReactNode; 
  className?: string; 
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
}> = ({ children, className = '', title, subtitle, action }) => (
  <div className={`glass-panel rounded-2xl p-6 relative overflow-hidden transition-all duration-300 hover:border-white/20 ${className}`}>
    {(title || action) && (
      <div className="mb-6 flex items-start justify-between">
        <div>
          {title && <h3 className="text-xl font-bold text-white tracking-wide">{title}</h3>}
          {subtitle && <p className="text-sm text-slate-400 mt-1">{subtitle}</p>}
        </div>
        {action && <div>{action}</div>}
      </div>
    )}
    {/* Subtle gradient background instead of harsh corners */}
    <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full filter blur-[80px] -z-10 translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
    
    <div className="relative z-10">
      {children}
    </div>
  </div>
);

export const CyberButton: React.FC<{ 
  onClick?: () => void; 
  children: React.ReactNode; 
  variant?: 'primary' | 'danger' | 'success' | 'ghost'; 
  disabled?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}> = ({ onClick, children, variant = 'primary', disabled, className = '', size = 'md' }) => {
  const baseStyles = "relative overflow-hidden rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-8 py-3 text-base"
  };

  const variants = {
    primary: 'bg-cyan-500 hover:bg-cyan-400 text-slate-900 shadow-[0_0_20px_rgba(34,211,238,0.3)]',
    danger: 'bg-red-500 hover:bg-red-400 text-white shadow-[0_0_20px_rgba(248,113,113,0.3)]',
    success: 'bg-green-500 hover:bg-green-400 text-slate-900 shadow-[0_0_20px_rgba(74,222,128,0.3)]',
    ghost: 'bg-slate-800/50 hover:bg-slate-700 text-slate-300 border border-slate-700',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${sizes[size]} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export const CyberBadge: React.FC<{ status: 'safe' | 'warning' | 'danger' | 'neutral'; text: string }> = ({ status, text }) => {
  const styles = {
    safe: 'bg-green-500/10 text-green-400 border-green-500/20',
    warning: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    danger: 'bg-red-500/10 text-red-400 border-red-500/20',
    neutral: 'bg-slate-500/10 text-slate-400 border-slate-500/20'
  };

  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${styles[status]} flex items-center gap-1.5`}>
      <span className={`w-1.5 h-1.5 rounded-full ${status === 'safe' ? 'bg-green-400' : status === 'warning' ? 'bg-yellow-400' : status === 'danger' ? 'bg-red-400' : 'bg-slate-400'}`}></span>
      {text}
    </span>
  );
};

export const ScanOverlay = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl z-20">
    <div className="scan-line"></div>
    <div className="absolute inset-0 bg-cyan-500/5 backdrop-blur-[1px]"></div>
    <div className="absolute bottom-4 left-0 w-full text-center text-cyan-400 font-mono text-sm animate-pulse tracking-widest">
      SCANNING IN PROGRESS...
    </div>
  </div>
);
