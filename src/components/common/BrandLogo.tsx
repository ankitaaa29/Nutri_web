import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ compact = false }) => {
  return (
    <div
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        lineHeight: 1,
        userSelect: 'none',
      }}
    >
      <svg
        width={compact ? 148 : 168}
        height={compact ? 46 : 52}
        viewBox="0 0 210 66"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Nayatan Wellness"
      >
        {/* Top stylized yogi/lotus accent over center */}
        <circle cx="105" cy="9" r="3.2" fill="#D93829" />
        <path
          d="M95 16C98 12.5 102 12 105 14C108 12 112 12.5 115 16"
          stroke="#D93829"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* NAYATAN main wordmark with tall outer N pillars */}
        <text
          x="105"
          y="36"
          textAnchor="middle"
          fill="#0B7A29"
          fontFamily="Montserrat, sans-serif"
          fontWeight="800"
          fontSize="26"
          letterSpacing="1.5"
        >
          <tspan fontSize="31" dy="2">
            N
          </tspan>
          <tspan fontSize="24" dy="-2">
            AYAT
          </tspan>
          <tspan fontSize="24">A</tspan>
          <tspan fontSize="31" dy="2">
            N
          </tspan>
        </text>

        {/* Left & Right coral-red horizontal accent lines flanking WELLNESS */}
        <line x1="12" y1="45" x2="62" y2="45" stroke="#D93829" strokeWidth="1.6" />
        <line x1="148" y1="45" x2="198" y2="45" stroke="#D93829" strokeWidth="1.6" />

        {/* WELLNESS subtitle */}
        <text
          x="105"
          y="48.5"
          textAnchor="middle"
          fill="#0B7A29"
          fontFamily="Montserrat, sans-serif"
          fontWeight="700"
          fontSize="10.5"
          letterSpacing="2.2"
        >
          WELLNESS
        </text>

        {/* Bottom tiny tagline */}
        <text
          x="105"
          y="60"
          textAnchor="middle"
          fill="#1B6D2E"
          fontFamily="Open Sans, sans-serif"
          fontWeight="600"
          fontSize="6.7"
          letterSpacing="0.5"
        >
          your body • your mind • your spirit
        </text>
      </svg>
    </div>
  );
};
