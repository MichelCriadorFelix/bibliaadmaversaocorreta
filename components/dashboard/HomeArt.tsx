/* Arte dos três cartões: imagens WebP pequenas em public/art e brilho em CSS, para não pesar. */
export const HomeArtCss = () => (
  <style>{`
    .ha-sheen::after{content:'';position:absolute;top:-20%;bottom:-20%;left:0;width:38%;pointer-events:none;
      background:linear-gradient(90deg,transparent,rgba(255,236,190,.20),transparent);transform:translateX(-160%) skewX(-18deg);animation:haSheen 7s ease-in-out infinite}
    .ha-d1::after{animation-delay:.6s}.ha-d2::after{animation-delay:1.1s}.ha-d3::after{animation-delay:1.6s}
    @keyframes haSheen{0%{transform:translateX(-160%) skewX(-18deg)}22%,100%{transform:translateX(420%) skewX(-18deg)}}
    @media (prefers-reduced-motion:reduce){.ha-sheen::after{display:none}}
    body.perf-mode .ha-sheen::after{display:none}
  `}</style>
);

export const Frame = () => (
  <>
    <span className="hidden dark:block absolute inset-0 bg-black/25 pointer-events-none" />
    <span className="absolute inset-[5px] rounded-[19px] border border-[#EBD49A]/35 dark:border-[#EBD49A]/45 pointer-events-none" />
  </>
);

const Arte = ({ nome, alt = '100%', de = 45 }: { nome: string; alt?: string; de?: number }) => (
  <>
    <img src={`/art/${nome}.webp`} alt="" aria-hidden="true" decoding="async" className="absolute left-0 right-0 top-0 w-full object-cover object-top pointer-events-none" style={{ height: alt }} />
    <span className="absolute inset-0 pointer-events-none" style={{ background: `linear-gradient(180deg,rgba(14,6,3,0) ${de}%,rgba(14,6,3,1) ${de + 18}%,rgba(14,6,3,1) 100%)` }} />
  </>
);
export const ArtPanorama = () => <Arte nome="ebd" de={55} />;
export const ArtCaminho = () => <Arte nome="disc" alt="152px" de={47} />;
export const ArtDevocional = () => (
  <>
    <img src="/art/devo.webp" alt="" aria-hidden="true" decoding="async" className="absolute inset-0 w-full h-full object-cover object-top pointer-events-none" />
    <span className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(180deg,rgba(8,4,30,0) 55%,rgba(8,4,30,.75) 100%)' }} />
  </>
);

export const ArtOuro = () => (
  <>
    <img src="/art/ouro.webp" alt="" decoding="async" className="absolute inset-0 w-full h-full object-cover object-right-bottom" />
    <span className="absolute inset-0" style={{ background: 'linear-gradient(100deg, rgba(240,218,156,.96) 0%, rgba(235,208,140,.85) 45%, rgba(235,208,140,.15) 75%, rgba(235,208,140,0) 100%)' }} />
    <span className="absolute inset-[5px] rounded-[23px] border border-[#6F4A10]/45 pointer-events-none" />
  </>
);

export const ArtBotao = ({ nome }: { nome: string }) => (
  <>
    <img src={`/art/${nome}.webp`} alt="" decoding="async" loading="lazy" className="absolute inset-0 w-full h-full object-cover object-top" />
    <span className="absolute inset-x-0 bottom-0 h-1/2" style={{ background: 'linear-gradient(transparent, rgba(12,5,3,.94) 75%)' }} />
    <span className="absolute inset-[4px] rounded-[17px] border border-[#EBD49A]/35 pointer-events-none" />
  </>
);
