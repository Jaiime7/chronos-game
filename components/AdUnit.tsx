import React from 'react';

export function AdUnit() {
  return (
    <div className="w-full max-w-md h-[50px] bg-slate-800/30 border-2 border-dashed border-slate-700 rounded-lg flex items-center justify-center text-[10px] text-slate-500 uppercase tracking-widest overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-700/10 to-transparent animate-pulse" />
      AD UNIT (Buscando anuncio...)
    </div>
  );
}
