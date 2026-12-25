import React from 'react';

// Artes 3D dos botões do Panorama (WebP pequenos em public/art/tiles, um por aba)
export const TileArt = ({ id }: { id: string }) => (
    <span aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <img src={`/art/tiles/${id}.webp`} alt="" decoding="async" className="w-full h-full object-cover" />
        <span className="absolute inset-0" style={{ background: 'linear-gradient(rgba(0,0,0,0) 45%,rgba(0,0,0,.73))' }} />
        <span className="absolute inset-0 rounded-[18px] border border-[#B8902F]" />
    </span>
);
