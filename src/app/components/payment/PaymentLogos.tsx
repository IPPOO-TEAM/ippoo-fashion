import React from "react";

// MOOV Africa Logo - Design officiel bleu
export function MoovLogo({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" rx="24" fill="#0051A5" />
      <g transform="translate(20, 35)">
        <path d="M0 40 L0 10 L12 35 L24 10 L24 40" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <ellipse cx="40" cy="25" rx="14" ry="18" stroke="white" strokeWidth="5" fill="none" />
        <ellipse cx="60" cy="25" rx="14" ry="18" stroke="white" strokeWidth="5" fill="none" />
        <path d="M72 40 L72 10 L78 10 L78 40" stroke="white" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
    </svg>
  );
}

// MTN Logo - Design officiel jaune et noir
export function MtnLogo({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" rx="24" fill="#FFCB05" />
      <g transform="translate(15, 30)">
        <path d="M5 50 L5 15 L20 40 L35 15 L50 40 L65 15 L65 50" stroke="#000000" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <text x="70" y="35" fill="#000000" fontSize="32" fontWeight="900" fontFamily="Arial Black, sans-serif">n</text>
      </g>
    </svg>
  );
}

// CELTIS Cash Logo - Design vert
export function CeltisLogo({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="celtisGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00A86B" />
          <stop offset="100%" stopColor="#008B5A" />
        </linearGradient>
      </defs>
      <rect width="120" height="120" rx="24" fill="url(#celtisGrad)" />
      <g transform="translate(25, 30)">
        <circle cx="35" cy="30" r="28" stroke="white" strokeWidth="7" fill="none" />
        <text x="18" y="42" fill="white" fontSize="38" fontWeight="900" fontFamily="Arial Black, sans-serif">C</text>
      </g>
    </svg>
  );
}

// Wave Logo - Design officiel turquoise avec vagues
export function WaveLogo({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="waveGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#01D7A2" />
          <stop offset="100%" stopColor="#00B88D" />
        </linearGradient>
      </defs>
      <rect width="120" height="120" rx="24" fill="url(#waveGrad)" />
      <g transform="translate(10, 35)">
        {/* Wave shapes */}
        <path d="M5 25 Q15 10 25 25 T45 25 T65 25 T85 25" stroke="white" strokeWidth="8" strokeLinecap="round" fill="none" />
        <path d="M5 45 Q15 30 25 45 T45 45 T65 45 T85 45" stroke="white" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.7" />
      </g>
    </svg>
  );
}

// Orange Money Logo - Design officiel orange
export function OrangeLogo({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" rx="24" fill="#FF7900" />
      <g transform="translate(30, 30)">
        {/* Orange square logo */}
        <rect width="60" height="60" rx="8" fill="white" />
        <circle cx="30" cy="30" r="22" fill="#FF7900" />
        <text x="16" y="40" fill="white" fontSize="28" fontWeight="900" fontFamily="Arial Black, sans-serif">O</text>
      </g>
    </svg>
  );
}

// VISA Logo - Design officiel
export function VisaLogo({ size = 60 }: { size?: number }) {
  const h = size * 0.625;
  return (
    <svg width={size} height={h} viewBox="0 0 160 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="160" height="100" rx="10" fill="#1434CB" />
      <g transform="translate(20, 25)">
        <text x="0" y="40" fill="#FFFFFF" fontSize="42" fontWeight="700" fontFamily="Arial, sans-serif" letterSpacing="2">VISA</text>
        <path d="M110 10 L125 10 L118 45 L103 45 Z" fill="#F7B600" />
      </g>
    </svg>
  );
}

// Mastercard Logo - Design officiel avec cercles rouge et orange
export function MastercardLogo({ size = 60 }: { size?: number }) {
  const h = size * 0.625;
  return (
    <svg width={size} height={h} viewBox="0 0 160 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="160" height="100" rx="10" fill="#000000" />
      <g transform="translate(40, 25)">
        <circle cx="25" cy="25" r="22" fill="#EB001B" opacity="0.9" />
        <circle cx="55" cy="25" r="22" fill="#F79E1B" opacity="0.9" />
        {/* Intersection */}
        <path d="M40 10 A22 22 0 0 0 40 40 A22 22 0 0 0 40 10" fill="#FF5F00" />
      </g>
    </svg>
  );
}

// IPPOO Cash Logo
export function IppooCashLogo({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ippooGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D4523A" />
          <stop offset="100%" stopColor="#B86B5A" />
        </linearGradient>
      </defs>
      <rect width="120" height="120" rx="24" fill="url(#ippooGrad)" />
      <circle cx="60" cy="60" r="35" stroke="#E8A830" strokeWidth="5" fill="none" />
      <text x="42" y="75" fill="white" fontSize="48" fontWeight="700" fontFamily="'Playfair Display', serif">I</text>
      <circle cx="82" cy="42" r="8" fill="#E8A830" />
    </svg>
  );
}

// QR Code Payment Logo
export function QrPaymentLogo({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="qrGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0066FF" />
          <stop offset="100%" stopColor="#0052CC" />
        </linearGradient>
      </defs>
      <rect width="120" height="120" rx="24" fill="url(#qrGrad)" />
      {/* QR Code pattern */}
      <g transform="translate(20, 20)">
        <rect x="0" y="0" width="30" height="30" rx="4" fill="white" />
        <rect x="50" y="0" width="30" height="30" rx="4" fill="white" />
        <rect x="0" y="50" width="30" height="30" rx="4" fill="white" />
        <rect x="7" y="7" width="16" height="16" rx="2" fill="#0066FF" />
        <rect x="57" y="7" width="16" height="16" rx="2" fill="#0066FF" />
        <rect x="7" y="57" width="16" height="16" rx="2" fill="#0066FF" />
        {/* Center dots */}
        <rect x="50" y="50" width="10" height="10" rx="2" fill="white" />
        <rect x="65" y="50" width="10" height="10" rx="2" fill="white" />
        <rect x="50" y="65" width="10" height="10" rx="2" fill="white" />
        <rect x="65" y="65" width="10" height="10" rx="2" fill="white" />
      </g>
    </svg>
  );
}

// Mobile Money Generic Icon
export function MobileMoneyIcon({ color = "#F97316", size = 24 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="3" width="12" height="18" rx="2" stroke={color} strokeWidth="2" fill="none" />
      <line x1="6" y1="18" x2="18" y2="18" stroke={color} strokeWidth="2" />
      <circle cx="12" cy="19.5" r="0.5" fill={color} />
      <path d="M10 8 L10 13 M14 8 L14 13 M10 10.5 L14 10.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
