import React from 'react';

interface LogoProps {
  className?: string;
  size?: number; // width and height of the monogram portion
  variant?: 'full' | 'monogram' | 'text-only' | 'horizontal';
  color?: string; // e.g. 'black', 'white'
}

export const LouetNostrumLogo: React.FC<LogoProps> = ({
  className = '',
  size = 40,
  variant = 'horizontal',
  color = 'currentColor'
}) => {
  // SVG Monogram portion (the intertwined L and N)
  const renderMonogram = (customSize: number) => (
    <svg
      width={customSize}
      height={customSize}
      viewBox="0 0 100 100"
      className="select-none"
      style={{ overflow: 'visible' }}
    >
      <g fill={color} style={{ fontFamily: '"Prata", "Cinzel", "Georgia", serif' }}>
        {/* L letter */}
        <text
          x="12"
          y="76"
          fontSize="82"
          fontWeight="400"
          letterSpacing="-0.05em"
        >
          L
        </text>
        {/* N letter overlapping */}
        <text
          x="35"
          y="78"
          fontSize="72"
          fontWeight="400"
          letterSpacing="-0.05em"
        >
          N
        </text>
      </g>
    </svg>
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
