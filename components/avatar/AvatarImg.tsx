import React, { useEffect, useMemo, useState } from 'react';
import { avatar } from './motor';
import { ehV2, semAnimacao } from './dados';
import { carregarMotor, desenhoSalvo, motor } from './v2/desenho';

// Avatar novo: baixa o motor na primeira vez. `falhou` = não deu para desenhar.
function useNovo(config: any, tipo: 'busto' | 'corpo', movimento?: string) {
    const novo = ehV2(config);
    const [pronto, setPronto] = useState(!!motor());
    const [semMotor, setSemMotor] = useState(false);
    useEffect(() => {
        if (!novo || pronto) return;
        let vivo = true;
        carregarMotor().then(() => vivo && setPronto(true)).catch(() => vivo && setSemMotor(true));
        return () => { vivo = false; };
    }, [novo, pronto]);
    const feito = useMemo(() => {
        if (!novo || !pronto) return { src: '', erro: false };
        try { return { src: desenhoSalvo(config, tipo, movimento, tipo === 'corpo' && !semAnimacao()), erro: false }; }
        catch { return { src: '', erro: true }; }
    }, [config, novo, pronto, tipo, movimento]);
    return { src: feito.src, falhou: novo && (semMotor || feito.erro) };
}

// Desenha o avatar salvo (só o rosto) sobre a inicial; sem avatar, fica a inicial.
// `antigo` aparece se o avatar novo não puder ser desenhado.
export const AvatarImg = ({ config, antigo }: { config: any; antigo?: any }) => {
    const novo = useNovo(config, 'busto');
    const velho = ehV2(config) ? (novo.falhou ? antigo : null) : config;
    const srcVelho = useMemo(() => {
        if (!velho || typeof velho !== 'object') return '';
        try { return avatar(velho, 'nada', 'busto'); } catch { return ''; }
    }, [velho]);
    const src = novo.src || srcVelho;
    return src ? <img src={src} alt="" loading="lazy" className="absolute inset-0 w-full h-full rounded-full object-cover" /> : null;
};

// Boneco de corpo inteiro, sem fundo, para o pódio. Em aparelho fraco fica parado.
const MOVIMENTO_NOVO: Record<string, string> = { pulo: 'alegria', aceno: 'aceno', continencia: 'continencia' };
export const AvatarCorpo = ({ config, antigo, anim, className, style, reserva }: { config: any; antigo?: any; anim: string; className?: string; style?: React.CSSProperties; reserva?: React.ReactNode }) => {
    const novo = useNovo(config, 'corpo', MOVIMENTO_NOVO[anim]);
    const velho = ehV2(config) ? (novo.falhou ? antigo : null) : config;
    const srcVelho = useMemo(() => {
        if (!velho || typeof velho !== 'object') return '';
        try { return avatar(velho, anim, semAnimacao() ? 'corpo' : 'podio'); } catch { return ''; }
    }, [velho, anim]);
    const src = novo.src || srcVelho;
    return src ? <img src={src} alt="" className={className} style={style} /> : <>{reserva}</>;
};
