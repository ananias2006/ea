import React, { useState } from 'react';
import { PawPrint } from 'lucide-react';

interface SmartMediaProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
}

export const SmartMedia: React.FC<SmartMediaProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
}) => {
  const [hasError, setHasError] = useState(false);
  const isVideo = /\.(mp4|webm|ogg)(\?.*)?$/i.test(src);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#B86F0D] to-[#D98A1B] text-white p-6 text-center ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <PawPrint className="w-10 h-10 text-[#FFFDF9] opacity-85" strokeWidth={1.6} />
        <span className="text-sm font-medium max-w-[22ch] opacity-90">{alt}</span>
      </div>
    );
  }

  if (isVideo) {
    return (
      <video
        src={src}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-label={alt}
        onError={() => setHasError(true)}
        className={className}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
