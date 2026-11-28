import React from 'react';

interface BrandLogoProps {
  name: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const BrandLogo: React.FC<BrandLogoProps> = ({ name, className = '', size = 'md' }) => {
  const sizeMap = {
    sm: 'w-7 h-7 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
    xl: 'w-16 h-16 text-xl',
  };

  const lower = name.toLowerCase();

  if (lower.includes('google')) {
    return (
      <div className={`flex items-center justify-center rounded-xl bg-white shadow-sm border border-slate-200/80 p-1.5 flex-shrink-0 ${sizeMap[size]} ${className}`}>
        <svg viewBox="0 0 24 24" className="w-full h-full">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
        </svg>
      </div>
    );
  }

  if (lower.includes('tcs') || lower.includes('tata')) {
    return (
      <div className={`flex items-center justify-center rounded-xl bg-white shadow-sm border border-slate-200/80 p-1 flex-shrink-0 ${sizeMap[size]} ${className}`}>
        <div className="flex flex-col items-center justify-center leading-none">
          <span className="font-extrabold tracking-tighter text-[#E91E63] text-sm scale-110">tcs</span>
          <span className="text-[7px] text-[#006699] font-bold tracking-tight">TATA</span>
        </div>
      </div>
    );
  }

  if (lower.includes('infosys')) {
    return (
      <div className={`flex items-center justify-center rounded-xl bg-white shadow-sm border border-slate-200/80 p-1 flex-shrink-0 ${sizeMap[size]} ${className}`}>
        <span className="font-bold text-[#007CC3] tracking-tighter text-xs">Infosys</span>
      </div>
    );
  }

  if (lower.includes('iit') || lower.includes('madras')) {
    return (
      <div className={`flex items-center justify-center rounded-xl bg-[#8B2323] text-amber-200 font-bold shadow-sm p-1 flex-shrink-0 ${sizeMap[size]} ${className}`}>
        <div className="flex flex-col items-center justify-center">
          <span className="text-[10px] leading-tight font-extrabold text-amber-300">IITM</span>
          <span className="text-[6px] tracking-widest text-white">MADRAS</span>
        </div>
      </div>
    );
  }

  if (lower.includes('smart india') || lower.includes('sih') || lower.includes('aicte')) {
    return (
      <div className={`flex items-center justify-center rounded-xl bg-gradient-to-tr from-orange-500 via-amber-400 to-emerald-500 text-white shadow-sm p-1 flex-shrink-0 ${sizeMap[size]} ${className}`}>
        <div className="text-center font-black leading-tight">
          <span className="text-[8px] block">SIH</span>
          <span className="text-[6px] block text-white/90">2026</span>
        </div>
      </div>
    );
  }

  if (lower.includes('microsoft')) {
    return (
      <div className={`flex items-center justify-center rounded-xl bg-white shadow-sm border border-slate-200/80 p-1.5 flex-shrink-0 ${sizeMap[size]} ${className}`}>
        <div className="grid grid-cols-2 gap-0.5 w-full h-full p-0.5">
          <div className="bg-[#F25022] rounded-xs" />
          <div className="bg-[#7FBA00] rounded-xs" />
          <div className="bg-[#00A4EF] rounded-xs" />
          <div className="bg-[#FFB900] rounded-xs" />
        </div>
      </div>
    );
  }

  if (lower.includes('zoho')) {
    return (
      <div className={`flex items-center justify-center rounded-xl bg-white shadow-sm border border-slate-200/80 p-1 flex-shrink-0 ${sizeMap[size]} ${className}`}>
        <div className="flex items-center gap-0.5 font-bold text-xs tracking-tighter">
          <span className="text-[#E42525]">Z</span>
          <span className="text-[#1083FE]">O</span>
          <span className="text-[#009E4D]">H</span>
          <span className="text-[#FFBF00]">O</span>
        </div>
      </div>
    );
  }

  if (lower.includes('amazon')) {
    return (
      <div className={`flex items-center justify-center rounded-xl bg-white shadow-sm border border-slate-200/80 p-1 flex-shrink-0 ${sizeMap[size]} ${className}`}>
        <span className="font-extrabold text-slate-800 text-xs">amazon</span>
      </div>
    );
  }

  // Fallback icon
  return (
    <div className={`flex items-center justify-center rounded-xl bg-blue-50 text-blue-600 font-bold border border-blue-100 flex-shrink-0 ${sizeMap[size]} ${className}`}>
      {name.substring(0, 2).toUpperCase()}
    </div>
  );
};

export default BrandLogo;
