'use client';

import { useEffect, useRef, useState } from 'react';
import type { ImageFramingConfig } from '@/types/database';
import { getFramedImageStyle, type NaturalDimensions } from '@/lib/utils/framing';

interface FramedImageProps {
  src: string;
  alt: string;
  framing?: ImageFramingConfig | null;
  className?: string;
}

export function FramedImage({ src, alt, framing, className = '' }: FramedImageProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [natural, setNatural] = useState<NaturalDimensions>({ width: 0, height: 0 });
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0 && img.naturalHeight > 0) {
      setNatural({ width: img.naturalWidth, height: img.naturalHeight });
    }
  }, [src]);

  if (!framing) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        className={className}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        loading="lazy"
      />
    );
  }

  const transform = isMobile ? framing.mobile_transform : framing.desktop_transform;
  const frame = isMobile
    ? { width: framing.mobile_frame_width, height: framing.mobile_frame_height }
    : { width: framing.frame_width, height: framing.frame_height };

  const style = getFramedImageStyle(natural, frame, transform);

  return (
    <div className={`framed-media ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="lazy"
        style={style}
        onLoad={(e) => {
          const el = e.currentTarget;
          if (el.naturalWidth > 0 && el.naturalHeight > 0) {
            setNatural({ width: el.naturalWidth, height: el.naturalHeight });
          }
        }}
      />
    </div>
  );
}
