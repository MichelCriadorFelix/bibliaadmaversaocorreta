import React, { useMemo } from 'react';
import { avatar } from './motor';

// Desenha o avatar salvo (só o rosto) sobre a inicial; sem avatar, fica a inicial
export const AvatarImg = ({ config }: { config: any }) => {
    const src = useMemo(() => {
        if (!config || typeof config !== 'object') return '';
        try { return avatar(config, 'nada', 'busto'); } catch { return ''; }
    }, [config]);
    return src ? <img src={src} alt="" loading="lazy" className="absolute inset-0 w-full h-full rounded-full object-cover" /> : null;
};

// Boneco de corpo inteiro, sem fundo, para o pódio. Em aparelho fraco fica parado.
export const AvatarCorpo = ({ config, anim, className, style }: { config: any; anim: string; className?: string; style?: React.CSSProperties }) => {
    const src = useMemo(() => {
        const parado = typeof document !== 'undefined' && document.body.classList.contains('perf-mode');
        try { return avatar(config, anim, parado ? 'corpo' : 'podio'); } catch { return ''; }
    }, [config, anim]);
    return src ? <img src={src} alt="" className={className} style={style} /> : null;
};
