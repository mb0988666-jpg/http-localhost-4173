import React from 'react';

/** شعار JAVA — Drinks & Burger النيون الأصفر (برجر + بطاطس + مشروب) */
export function BrandEmblem({ className = 'w-11 h-11' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* البطاطس (يسار أعلى) */}
      <path
        d="M14 25L11 13M18 24L16 11M22 23L21 10M26 23L26 11"
        stroke="#facc15"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M12 24H27L25 32H14L12 24Z"
        stroke="#facc15"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* المشروب مع الشاليموه (يمين أعلى) */}
      <path
        d="M41 19H53L50 34H43L41 19Z"
        stroke="#facc15"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M47 19L50 9L54 8"
        stroke="#facc15"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* البرجر (المنتصف) */}
      <path
        d="M16 38C16 30 23 26 32 26C41 26 48 30 48 38H16Z"
        stroke="#facc15"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <circle cx="25" cy="32" r="1" fill="#facc15" />
      <circle cx="32" cy="30" r="1" fill="#facc15" />
      <circle cx="39" cy="32" r="1" fill="#facc15" />
      {/* الجبن الذائب واللحم */}
      <path
        d="M14 42H50"
        stroke="#facc15"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M22 42V46C22 47.5 24 47.5 24 46V42M34 42V48C34 49.5 36.5 49.5 36.5 48V42"
        stroke="#facc15"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* الخبز السفلي */}
      <path
        d="M17 48H47C47 52 43 55 32 55C21 55 17 52 17 48Z"
        stroke="#facc15"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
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

/** زخرفة فاصل ناعم بين الأقسام */
export function SectionOrnament() {
  return (
    <div className="flex items-center justify-center gap-3 my-4" aria-hidden="true">
      <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-[#facc15]/70 to-transparent" />
      <span className="w-2 h-2 rotate-45 border border-[#facc15]/80 bg-[#facc15]/25" />
      <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-[#facc15]/70 to-transparent" />
    </div>
  );
}
