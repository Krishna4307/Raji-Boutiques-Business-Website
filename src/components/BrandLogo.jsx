import React from 'react';
import { Link } from 'react-router-dom';
import { useBoutique } from '../context/BoutiqueContext';
/**
 * Exact RB Monogram Crest Logo:
 * - RB initials
 * - Double diamond-shaped border
 * - Antique gold outer border (#B08D57)
 * - Burgundy inner border and letters (#641E2B)
 */

export function RBMonogram({ size = 46 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M22 3L39 22L22 41L5 22L22 3Z" stroke="#B08D57" strokeWidth="1.4" />
      <path
        d="M22 7.5L34.5 22L22 36.5L9.5 22L22 7.5Z"
        stroke="#641E2B"
        strokeWidth="1"
        opacity="0.65"
      />
      <text
        x="22"
        y="25.5"
        textAnchor="middle"
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="14"
        fontWeight="600"
        fill="#641E2B"
        letterSpacing="0.5"
      >
        RB
      </text>
    </svg>
  );
}
export default function BrandLogo({ showTagline = true, light = false }) {
  const { boutiqueInfo } = useBoutique();
  return (
    <Link
      to="/"
      className="brand-logo"
      aria-label={`${boutiqueInfo.name} Home`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        textDecoration:"none",
        gap: '12px',
      }}
    >
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: light ? 'rgba(253, 251, 247, 0.94)' : 'transparent',
          borderRadius: '10px',
          padding: light ? '3px' : '0',
          flexShrink: 0,
        }}
      >
        <RBMonogram size={46} />
      </span>
      <span style={{ display: 'flex', flexDirection: 'column' }}>
        <span
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.38rem',
            fontWeight: 700,
            letterSpacing: '0.03em',
            lineHeight: 1.05,
            color: light ? 'var(--color-ivory)' : 'var(--color-burgundy-dark)',
          }}
        >
          {boutiqueInfo.name}
        </span>
        {showTagline && (
          <span
            style={{
              fontSize: '0.7rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: light ? 'var(--color-gold-light)' : 'var(--color-gold-dark)',
              marginTop: '3px',
            }}
          >
            Where Tradition Meets Elegance
          </span>
        )}
      </span>
    </Link>
  );
}