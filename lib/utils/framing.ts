import type { CSSProperties } from 'react';
import type { FrameTransform } from '@/types/database';

export interface FrameDimensions {
  width: number;
  height: number;
}

export interface NaturalDimensions {
  width: number;
  height: number;
}

/**
 * Computes base cover dimensions (at zoom = 1) inside a fixed frame.
 */
export function getCoverBaseSize(
  natural: NaturalDimensions,
  frame: FrameDimensions
): { baseW: number; baseH: number } {
  const imgRatio =
    natural.width > 0 && natural.height > 0
      ? natural.width / natural.height
      : frame.width / frame.height;
  const containerRatio = frame.width / Math.max(1, frame.height);

  if (imgRatio > containerRatio) {
    return {
      baseW: frame.height * imgRatio,
      baseH: frame.height,
    };
  }
  return {
    baseW: frame.width,
    baseH: frame.width / imgRatio,
  };
}

/**
 * Clamps pan offsets (in frame pixels) so the scaled image never exposes empty frame edges.
 */
export function clampFrameTransform(
  next: FrameTransform,
  natural: NaturalDimensions,
  frame: FrameDimensions
): FrameTransform {
  const zoom = Math.min(3, Math.max(1, Number(next.zoom) || 1));
  const { baseW, baseH } = getCoverBaseSize(natural, frame);
  const maxOffsetX = Math.max(0, (baseW * zoom - frame.width) / 2);
  const maxOffsetY = Math.max(0, (baseH * zoom - frame.height) / 2);

  return {
    zoom,
    offsetX: Math.round(Math.max(-maxOffsetX, Math.min(maxOffsetX, next.offsetX))),
    offsetY: Math.round(Math.max(-maxOffsetY, Math.min(maxOffsetY, next.offsetY))),
  };
}

/**
 * Returns identical CSS styles for both FrameEditor and FramedImage.
 */
export function getFramedImageStyle(
  natural: NaturalDimensions,
  frame: FrameDimensions,
  transform: FrameTransform
): CSSProperties {
  const { baseW, baseH } = getCoverBaseSize(natural, frame);
  const widthPct = (baseW / Math.max(1, frame.width)) * 100;
  const heightPct = (baseH / Math.max(1, frame.height)) * 100;
  const shiftXPct = (transform.offsetX / Math.max(1, baseW)) * 100;
  const shiftYPct = (transform.offsetY / Math.max(1, baseH)) * 100;

  return {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: `${widthPct}%`,
    height: `${heightPct}%`,
    maxWidth: 'none',
    maxHeight: 'none',
    objectFit: 'cover',
    transformOrigin: 'center center',
    transform: `translate(calc(-50% + ${shiftXPct}%), calc(-50% + ${shiftYPct}%)) scale(${transform.zoom})`,
    pointerEvents: 'none',
    userSelect: 'none',
  };
}
