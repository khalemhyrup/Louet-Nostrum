import React from 'react';

// 1. Impor langsung gambar PNG dari folder assets
import logoBlack from '../assets/louet-nostrum-black.png';
import logoWhite from '../assets/louet-nostrum-white.png';

interface LogoProps {
  className?: string;
  size?: number;
  variant?: 'full' | 'monogram' | 'text-only' | 'horizontal';
  color?: string; // 'black' atau 'white'
}

export const LouetNostrumLogo: React.FC<LogoProps> = ({
  className = '',
  size = 40,
  variant = 'horizontal',
  color = 'black'
}) => {
  // 2. Tentukan gambar mana yang dipakai berdasarkan properti warna/kelas
  const isWhite = color === 'white' || color === '#ffffff' || className.includes('text-white');
  const logoSrc = isWhite ? logoWhite : logoBlack;

  const renderMonogram = (customSize: number) => (
    // 3. Tampilkan gambar PNG menggunakan tag <img>
    <img
      src={logoSrc}
      width={customSize}
      height={customSize}
      alt="LN Monogram"
      className="select-none object-contain"
      referrerPolicy="no-referrer"
    />
  );

  if (variant === 'monogram') {
    return <div className={`inline-flex items-center justify-center ${className}`}>{renderMonogram(size)}</div>;
  }

  if (variant === 'text-only') {
    return (
      <div className={`flex flex-col items-center text-center ${className}`} style={{ color }}>
        <h1 className="font-display text-xl md:text-2xl font-bold tracking-[0.25em] uppercase select-none leading-none">
          LOUET NOSTRUM
        </h1>
        <p className="font-sans text-[9px] md:text-[10px] tracking-[0.4em] text-neutral-500 uppercase font-semibold mt-1.5 leading-none">
          PARIS EST. 1898
        </p>
      </div>
    );
  }

  if (variant === 'horizontal') {
    return (
      <div className={`flex items-center select-none ${className}`} style={{ color }}>
        {renderMonogram(size)}
        <div className="flex flex-col justify-center border-l border-neutral-300 pl-3 ml-1.5">
          <h1 className="font-display text-[15px] md:text-[17px] font-bold tracking-[0.20em] uppercase leading-none">
            LOUET NOSTRUM
          </h1>
          <p className="font-sans text-[7.5px] tracking-[0.26em] text-neutral-500 uppercase font-semibold mt-1 leading-none">
            PARIS EST. 1898
          </p>
        </div>
      </div>
    );
  }

  // Full stacked variant
  return (
    <div className={`flex flex-col items-center text-center select-none ${className}`} style={{ color }}>
      {renderMonogram(size * 1.5)}
      <div className="mt-3">
        <h1 className="font-display text-base md:text-lg font-bold tracking-[0.24em] uppercase leading-none">
          LOUET NOSTRUM
        </h1>
        <p className="font-sans text-[8.5px] tracking-[0.36em] text-neutral-500 uppercase font-semibold mt-1.5 leading-none">
          PARIS EST. 1898
        </p>
      </div>
    </div>
  );
};
