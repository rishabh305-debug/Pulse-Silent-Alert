import React from "react";

const base = (children, size, extra = {}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...extra}>
    {children}
  </svg>
);

export const Bell = ({ size = 16, color }) => base(<>
  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
  <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
</>, size, { style: { color } });

export const FileText = ({ size = 16, color }) => base(<>
  <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
  <path d="M14 2v6h6" />
  <path d="M9 13h6" /><path d="M9 17h6" />
</>, size, { style: { color } });

export const Filter = ({ size = 16, color }) => base(
  <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
, size, { style: { color } });

export const PlayCircle = ({ size = 16, color }) => base(<>
  <circle cx="12" cy="12" r="10" />
  <polygon points="10 8 16 12 10 16 10 8" />
</>, size, { style: { color } });

export const X = ({ size = 16, color }) => base(<>
  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
</>, size, { style: { color } });

export const ChevronRight = ({ size = 16, color }) => base(
  <polyline points="9 18 15 12 9 6" />
, size, { style: { color } });

export const TrendingUp = ({ size = 16, color }) => base(<>
  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
  <polyline points="17 6 23 6 23 12" />
</>, size, { style: { color } });

export const TrendingDown = ({ size = 16, color }) => base(<>
  <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
  <polyline points="17 18 23 18 23 12" />
</>, size, { style: { color } });

export const Minus = ({ size = 16, color }) => base(
  <line x1="5" y1="12" x2="19" y2="12" />
, size, { style: { color } });

export const ArrowLeft = ({ size = 16, color }) => base(<>
  <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
</>, size, { style: { color } });

export const RotateCcw = ({ size = 16, color }) => base(<>
  <polyline points="1 4 1 10 7 10" />
  <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
</>, size, { style: { color } });
