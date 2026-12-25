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
