'use client';

import { useEffect, useState } from 'react';
import type { ImageFramingConfig } from '@/types/database';

interface FramedImageProps {
  src: string;
  alt: string;
  framing?: ImageFramingConfig | null;
  className?: string;
}

export function FramedImage({ src, alt, framing, className = '' }: FramedImageProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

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
  const frameW = isMobile ? framing.mobile_frame_width : framing.frame_width;
  const frameH = isMobile ? framing.mobile_frame_height : framing.frame_height;

  // Convert stored pixel offsets relative to reference frame dimensions into
  // percentage shifts so the image scales identically at any responsive width.
  const shiftXPct = (transform.offsetX / frameW) * 100;
  const shiftYPct = (transform.offsetY / frameH) * 100;

  return (
    <div className={`framed-media ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="framed-media__img"
        loading="lazy"
        style={{
          minWidth: '100%',
          minHeight: '100%',
          width: 'auto',
          height: 'auto',
          transform: `translate(calc(-50% + ${shiftXPct}%), calc(-50% + ${shiftYPct}%)) scale(${transform.zoom})`,
        }}
      />
    </div>
  );
}
