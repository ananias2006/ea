import React from 'react';

interface AldeiaLogoProps {
  size?: number;
  className?: string;
}

export const AldeiaLogoEmblem: React.FC<AldeiaLogoProps> = ({ size = 44, className = '' }) => {
  return (
    <div
      style={{ width: size, height: size }}
      className={`rounded-full bg-[#FFFDF9] p-1.5 shadow-sm ring-2 ring-[#D98A1B]/35 overflow-hidden shrink-0 flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
        {/* Stylized dynamic C emblem inspired by Centro de Bem Estar Animal */}
        <path
          d="M27.5 14C17.28 14 9 22.06 9 32C9 41.94 17.28 50 27.5 50C31.2 50 34.64 48.94 37.54 47.1L30.2 38.6C29.36 39.04 28.45 39.28 27.5 39.28C23.36 39.28 20 36.02 20 32C20 27.98 23.36 24.72 27.5 24.72C28.45 24.72 29.36 24.96 30.2 25.4L37.54 16.9C34.64 15.06 31.2 14 27.5 14Z"
          fill="#D98A1B"
        />
        <path
          d="M52.5 21.8C48.8 15.8 42.15 11.8 34.5 11.8C32.4 11.8 30.38 12.1 28.48 12.66L35.35 20.6C36.7 20.38 38.12 20.52 39.5 21.08C42.9 22.46 45.25 25.7 45.25 29.5C45.25 30.35 45.12 31.18 44.88 31.95L54.9 35.15C55.45 33.4 55.75 31.52 55.75 29.58C55.75 26.74 54.56 24.06 52.5 21.8Z"
          fill="#4A2B11"
        />
        <path
          d="M44.88 32.05C45.12 32.82 45.25 33.65 45.25 34.5C45.25 38.3 42.9 41.54 39.5 42.92C38.12 43.48 36.7 43.62 35.35 43.4L28.48 51.34C30.38 51.9 32.4 52.2 34.5 52.2C42.15 52.2 48.8 48.2 52.5 42.2C54.56 39.94 55.75 37.26 55.75 34.42C55.75 32.48 55.45 30.6 54.9 28.85L44.88 32.05Z"
          fill="#4A2B11"
        />
      </svg>
    </div>
  );
};
