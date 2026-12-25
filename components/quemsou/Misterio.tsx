import React from 'react';

// Figura misteriosa (vulto com manto e auréola) usada no botão e na tela do jogo
export const Misterio: React.FC<{ className?: string; semFundo?: boolean }> = ({ className, semFundo }) => (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
        <defs>
            <radialGradient id="qs-ceu" cx="50%" cy="38%" r="70%"><stop offset="0" stopColor="#6B4BA8" /><stop offset=".55" stopColor="#2E1C55" /><stop offset="1" stopColor="#120A26" /></radialGradient>
            <linearGradient id="qs-manto" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3A2A1E" /><stop offset="1" stopColor="#0E0907" /></linearGradient>
            <linearGradient id="qs-ouro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF0C2" /><stop offset="1" stopColor="#C29B52" /></linearGradient>
        </defs>
        {!semFundo && <rect width="120" height="120" fill="url(#qs-ceu)" />}
        {[[14, 20, 1.6], [100, 16, 1.2], [108, 48, 1.8], [20, 56, 1], [88, 30, .9], [34, 12, 1]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#FFF0C2" opacity=".85" />)}
        <circle cx="60" cy="44" r="31" fill="none" stroke="#EBD49A" strokeWidth="1.5" opacity=".55" />
        <path d="M60 17c-19 0-28 16-28 34 0 9 2 14 2 18-10 8-18 26-20 51h92c-2-25-10-43-20-51 0-4 2-9 2-18 0-18-9-34-28-34z" fill="url(#qs-manto)" />
        <path d="M60 27c-13 0-19 12-19 26s8 25 19 25 19-11 19-25-6-26-19-26z" fill="#0B0605" />
        <path d="M60 27c-13 0-19 12-19 26M46 80c-7 10-11 24-12 40M74 80c7 10 11 24 12 40" fill="none" stroke="#C29B52" strokeWidth="1.3" opacity=".6" />
        <text x="60" y="66" textAnchor="middle" fontSize="36" fontWeight="700" fontFamily="Cinzel, serif" fill="url(#qs-ouro)">?</text>
    </svg>
);
