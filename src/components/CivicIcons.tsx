import React from 'react';

interface IconProps {
  className?: string;
}

export const SovereignPillarCrest: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg
    className={className}
    viewBox="0 0 28 28"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M4 24h20M6 21h16M8 10v11M14 10v11M20 10v11M4 10l10-6 10 6H4z" />
    <circle cx="14" cy="7.2" r="1.2" fill="#855E1B" stroke="none" />
  </svg>
);

export const ParcelGridIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="3" y="3" width="18" height="18" rx="1.5" />
    <path d="M3 10h18M10 3v18M16 10v11" />
    <circle cx="6.5" cy="6.5" r="1" fill="#855E1B" stroke="none" />
  </svg>
);

export const SettlementPulseIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="2.5" y="5" width="19" height="14" rx="1.5" />
    <path d="M2.5 9.5h19" />
    <path d="M6.5 14.5h3l1.5-2.5 2 4 1.5-1.5h3" stroke="#855E1B" />
  </svg>
);

export const OfficialMedallionSeal: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 2.5l2.6 2.1 3.4-.3.8 3.3 2.7 2-1.2 3.2 1.2 3.2-2.7 2-.8 3.3-3.4-.3L12 21.5l-2.6-2.1-3.4.3-.8-3.3-2.7-2 1.2-3.2-1.2-3.2 2.7-2 .8-3.3 3.4.3L12 2.5z" />
    <polyline points="8.8 12.2 11 14.4 15.5 9.8" stroke="#B88C32" />
  </svg>
);

export const AuditScaleIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 4v16M7 20h10M5 7h14" />
    <path d="M5 7l-2.5 6h5L5 7zM19 7l-2.5 6h5L19 7z" />
    <circle cx="12" cy="4" r="1.2" fill="#855E1B" stroke="none" />
  </svg>
);

export const DefaulterStampIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 3l8.5 15.5H3.5L12 3z" />
    <path d="M12 9.5v4" />
    <circle cx="12" cy="16" r="0.8" fill="currentColor" stroke="none" />
  </svg>
);

export const ProtocolCompassIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="9" />
    <polygon points="15.5 8.5 13.4 13.4 8.5 15.5 10.6 10.6 15.5 8.5" stroke="#855E1B" />
    <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const CivicGlobeIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M3.5 9h17M3.5 15h17" />
    <ellipse cx="12" cy="12" rx="4" ry="9" stroke="#855E1B" />
  </svg>
);
