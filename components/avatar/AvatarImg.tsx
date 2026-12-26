import React, { useEffect, useMemo, useState } from 'react';
import { avatar } from './motor';
import { ehV2, semAnimacao } from './dados';
import { carregarMotor, desenhoSalvo, motor } from './v2/desenho';

// Avatar novo: baixa o motor na primeira vez. Se falhar, fica a inicial por baixo.
function useNovo(config: any, tipo: 'busto' | 'corpo', movimento?: string) {
    const novo = ehV2(config);
    const [pronto, setPronto] = useState(!!motor());
    useEffect(() => {
        if (!novo || pronto) return;
        let vivo = true;
        carregarMotor().then(() => vivo && setPronto(true)).catch(() => { });
        return () => { vivo = false; };
    }, [novo, pronto]);
    return useMemo(() => {
        if (!novo || !pronto) return '';
        try { return desenhoSalvo(config, tipo, movimento); } catch { return ''; }
    }, [config, novo, pronto, tipo, movimento]);
}

// Desenha o avatar salvo (só o rosto) sobre a inicial; sem avatar, fica a inicial
export const AvatarImg = ({ config }: { config: any }) => {
    const antigo = useMemo(() => {
        if (!config || typeof config !== 'object' || ehV2(config)) return '';
        try { return avatar(config, 'nada', 'busto'); } catch { return ''; }
    }, [config]);
    const novo = useNovo(config, 'busto');
    const src = novo || antigo;
    return src ? <img src={src} alt="" loading="lazy" className="absolute inset-0 w-full h-full rounded-full object-cover" /> : null;
};

// Boneco de corpo inteiro, sem fundo, para o pódio. Em aparelho fraco fica parado.
const MOVIMENTO_NOVO: Record<string, string> = { pulo: 'alegria', aceno: 'aceno', continencia: 'continencia' };
export const AvatarCorpo = ({ config, anim, className, style, reserva }: { config: any; anim: string; className?: string; style?: React.CSSProperties; reserva?: React.ReactNode }) => {
    const antigo = useMemo(() => {
        if (ehV2(config)) return '';
        try { return avatar(config, anim, semAnimacao() ? 'corpo' : 'podio'); } catch { return ''; }
    }, [config, anim]);
    const novo = useNovo(config, 'corpo', MOVIMENTO_NOVO[anim]);
    const src = novo || antigo;
    return src ? <img src={src} alt="" className={className} style={style} /> : <>{reserva}</>;
};
