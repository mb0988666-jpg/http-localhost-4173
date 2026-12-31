import React from 'react';

/** شعار Java Zone الهندسي الفاخر باللون الذهبي */
export function BrandEmblem({ className = 'w-10 h-10' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="4"
        y="4"
        width="40"
        height="40"
        rx="12"
        stroke="url(#goldGrad)"
        strokeWidth="1.5"
      />
      <rect
        x="11"
        y="11"
        width="26"
        height="26"
        rx="3"
        transform="rotate(45 24 24)"
        stroke="url(#goldGrad)"
        strokeWidth="1.2"
        opacity="0.7"
      />
      <path
        d="M24 14C26.5 18 28 21 28 24.5C28 27 26.2 29.5 24 30.5C21.8 29.5 20 27 20 24.5C20 21 21.5 18 24 14Z"
        fill="url(#goldGrad)"
      />
      <circle cx="24" cy="34" r="1.4" fill="#d4af6a" />
      <defs>
        <linearGradient id="goldGrad" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#e7cb92" />
          <stop offset="0.5" stopColor="#d4af6a" />
          <stop offset="1" stopColor="#a88342" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** أيقونة واتساب رسمية واضحة */
export function WhatsAppIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 20.16C10.57 20.16 9.12 19.76 7.85 19.01L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.81 13.47 3.81 11.91C3.81 7.37 7.5 3.67 12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.16 12.05 20.16ZM16.56 13.99C16.31 13.87 15.1 13.27 14.87 13.19C14.65 13.11 14.48 13.07 14.32 13.31C14.16 13.56 13.68 14.12 13.54 14.28C13.4 14.45 13.25 14.47 13 14.34C12.75 14.22 11.96 13.96 11.01 13.11C10.27 12.45 9.78 11.64 9.63 11.39C9.49 11.14 9.62 11.01 9.74 10.89C9.85 10.78 9.99 10.6 10.11 10.46C10.23 10.31 10.28 10.21 10.36 10.04C10.44 9.88 10.4 9.73 10.34 9.61C10.28 9.48 9.78 8.27 9.58 7.77C9.38 7.29 9.17 7.36 9.02 7.35C8.88 7.34 8.71 7.34 8.55 7.34C8.38 7.34 8.11 7.4 7.89 7.65C7.66 7.9 7.02 8.5 7.02 9.71C7.02 10.92 7.91 12.09 8.03 12.26C8.15 12.42 9.77 14.92 12.25 15.99C12.84 16.25 13.3 16.4 13.66 16.51C14.25 16.7 14.79 16.67 15.22 16.61C15.7 16.54 16.68 16.01 16.89 15.43C17.09 14.85 17.09 14.36 17.03 14.26C16.97 14.15 16.81 14.11 16.56 13.99Z" />
    </svg>
  );
}

/** زخرفة فاصل عربي ناعم بين الأقسام */
export function SectionOrnament() {
  return (
    <div className="flex items-center justify-center gap-3 my-4" aria-hidden="true">
      <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-[#d4af6a]/70 to-transparent" />
      <span className="w-2 h-2 rotate-45 border border-[#d4af6a]/80 bg-[#d4af6a]/20" />
      <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-[#d4af6a]/70 to-transparent" />
    </div>
  );
}
