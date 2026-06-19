import React from "react";

/**
 * Clean flat vector zodiac icons (SVG paths).
 * Usage: <ZodiacIcon sign="belier" size={32} color="#D4B68A" />
 */

const paths: Record<string, React.ReactNode> = {
  belier: (
    <path
      d="M6 22C6 22 6 12 6 9C6 5.13 9.13 2 13 2C16.87 2 20 5.13 20 9C20 12 20 22 20 22M13 2C9.13 2 6 5.13 6 9M20 9C20 5.13 16.87 2 13 2"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  ),
  taureau: (
    <>
      <circle cx="13" cy="16" r="6" stroke="currentColor" strokeWidth="2" fill="none" />
      <path
        d="M7 4C5 2 3 3 3 3M19 4C21 2 23 3 23 3M7 4C7 4 7 10 13 10C19 10 19 4 19 4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </>
  ),
  gemeaux: (
    <>
      <path d="M5 4H21M5 22H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M9 4V22M17 4V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M5 4C5 4 9 7 13 7C17 7 21 4 21 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M5 22C5 22 9 19 13 19C17 19 21 22 21 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
    </>
  ),
  cancer: (
    <>
      <path
        d="M20 10C20 10 20 6 16 6C12 6 12 10 12 10C12 10 12 6 8 6C4 6 4 10 4 10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M4 16C4 16 4 20 8 20C12 20 12 16 12 16C12 16 12 20 16 20C20 20 20 16 20 16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </>
  ),
  lion: (
    <>
      <path
        d="M8 18C5.5 18 4 16 4 13C4 10 6 8 6 5C6 3 5 2 5 2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M5 2C5 2 8 4 10 4C12 4 14 2 14 2C14 2 12 5 12 8C12 11 14 13 14 13"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="17" cy="18" r="4" stroke="currentColor" strokeWidth="2" fill="none" />
      <path d="M21 18L23 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
    </>
  ),
  vierge: (
    <>
      <path
        d="M5 4V18M5 4C5 4 5 10 9 10M9 4V18M9 4C9 4 9 10 13 10M13 4V14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M13 14C13 14 16 14 18 16C20 18 19 21 17 22"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path d="M15 17L21 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
    </>
  ),
  balance: (
    <>
      <path d="M4 20H22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M6 15H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M13 15V5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path
        d="M7 5L13 5L19 5M7 5L4 11H10L7 5ZM19 5L16 11H22L19 5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </>
  ),
  scorpion: (
    <>
      <path
        d="M5 4V18M5 4C5 4 5 10 9 10M9 4V18M9 4C9 4 9 10 13 10M13 4V18C13 18 13 20 16 20C19 20 19 18 19 16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path d="M17 14L19 16L21 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  ),
  sagittaire: (
    <>
      <path d="M4 22L20 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M14 4H20V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M7 13L13 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
    </>
  ),
  capricorne: (
    <>
      <path
        d="M5 4V14C5 14 5 18 9 18C13 18 13 14 13 14V4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M13 14C13 14 16 14 18 16C20 18 20 22 18 22C16 22 16 20 16 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </>
  ),
  verseau: (
    <>
      <path
        d="M3 9L6 6L9 9L12 6L15 9L18 6L21 9"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M3 17L6 14L9 17L12 14L15 17L18 14L21 17"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </>
  ),
  poissons: (
    <>
      <path
        d="M4 13C4 13 8 8 12 8C8 8 4 3 4 3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M22 13C22 13 18 8 14 8C18 8 22 3 22 3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path d="M4 8H22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
    </>
  ),
};

// Map sign names to path keys
const signKeyMap: Record<string, string> = {
  belier: "belier",
  taureau: "taureau",
  gemeaux: "gemeaux",
  cancer: "cancer",
  lion: "lion",
  vierge: "vierge",
  balance: "balance",
  scorpion: "scorpion",
  sagittaire: "sagittaire",
  capricorne: "capricorne",
  verseau: "verseau",
  poissons: "poissons",
};

type Props = {
  /** slug or sign name (lowercase, without accents) */
  sign: string;
  size?: number;
  color?: string;
  className?: string;
  style?: React.CSSProperties;
};

export function ZodiacIcon({ sign, size = 24, color, className, style }: Props) {
  const key = signKeyMap[sign.toLowerCase()] || sign.toLowerCase();
  const p = paths[key];
  if (!p) return null;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 26 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ color, ...style }}
    >
      {p}
    </svg>
  );
}
