// Formato salvo do avatar. Sem o desenho aqui, para não pesar as telas.
// - avatar:  formato antigo. Nunca é apagado nem convertido.
// - avatar2: { v: 2, ...escolhas } do criador novo. Versão antiga do app em cache ignora este campo.
export const ehV2 = (c: any) => !!c && typeof c === 'object' && c.v === 2;
export const avatarDoUsuario = (u: any) => (ehV2(u?.avatar2) ? u.avatar2 : u?.avatar);

export const semAnimacao = () =>
    typeof document !== 'undefined' &&
    (document.body.classList.contains('perf-mode') || window.matchMedia('(prefers-reduced-motion: reduce)').matches);
