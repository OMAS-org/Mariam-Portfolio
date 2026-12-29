'use client';

import { useCallback, useRef, useState } from 'react';
import type { FrameTransform, ImageFramingConfig } from '@/types/database';

interface FrameEditorProps {
  targetKey: string;
  imageUrl: string;
  desktopFrame?: { width: number; height: number };
  mobileFrame?: { width: number; height: number };
  initialConfig?: ImageFramingConfig | null;
  onSaved?: (config: ImageFramingConfig) => void;
}

const DEFAULT_TRANSFORM: FrameTransform = { zoom: 1, offsetX: 0, offsetY: 0 };

export function FrameEditor({
  targetKey,
  imageUrl,
  desktopFrame = { width: 480, height: 300 },
  mobileFrame = { width: 320, height: 220 },
  initialConfig,
  onSaved,
}: FrameEditorProps) {
  const [mode, setMode] = useState<'desktop' | 'mobile'>('desktop');
  const [naturalSize, setNaturalSize] = useState<{ w: number; h: number }>({ w: 800, h: 600 });
  const [desktopTransform, setDesktopTransform] = useState<FrameTransform>(
    initialConfig?.desktop_transform ?? DEFAULT_TRANSFORM
  );
  const [mobileTransform, setMobileTransform] = useState<FrameTransform>(
    initialConfig?.mobile_transform ?? DEFAULT_TRANSFORM
  );
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);

  const activeFrame = mode === 'desktop' ? desktopFrame : mobileFrame;
  const activeTransform = mode === 'desktop' ? desktopTransform : mobileTransform;

  // Base scale ensures at zoom=1 the image covers 100% of the fixed frame with zero gaps.
  const baseScale = Math.max(
    activeFrame.width / Math.max(1, naturalSize.w),
    activeFrame.height / Math.max(1, naturalSize.h)
  );

  const clampTransform = useCallback(
    (
      next: FrameTransform,
      frame: { width: number; height: number },
      natSize: { w: number; h: number } = naturalSize
    ): FrameTransform => {
      const zoom = Math.min(4, Math.max(1, Number(next.zoom) || 1));
      const scale =
        Math.max(frame.width / Math.max(1, natSize.w), frame.height / Math.max(1, natSize.h)) *
        zoom;
      const renderedW = natSize.w * scale;
      const renderedH = natSize.h * scale;
      const maxOffsetX = Math.max(0, (renderedW - frame.width) / 2);
      const maxOffsetY = Math.max(0, (renderedH - frame.height) / 2);

      return {
        zoom,
        offsetX: Math.round(Math.min(maxOffsetX, Math.max(-maxOffsetX, next.offsetX))),
        offsetY: Math.round(Math.min(maxOffsetY, Math.max(-maxOffsetY, next.offsetY))),
      };
    },
    [naturalSize]
  );

  function updateActiveTransform(updater: (prev: FrameTransform) => FrameTransform) {
    if (mode === 'desktop') {
      setDesktopTransform((prev) => clampTransform(updater(prev), desktopFrame));
    } else {
      setMobileTransform((prev) => clampTransform(updater(prev), mobileFrame));
    }
  }

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: activeTransform.offsetX,
      originY: activeTransform.offsetY,
    };
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    updateActiveTransform((prev) => ({
      ...prev,
      offsetX: drag.originX + dx,
      offsetY: drag.originY + dy,
    }));
  }

  function handlePointerUp(event: React.PointerEvent<HTMLDivElement>) {
    if (dragRef.current?.pointerId === event.pointerId) {
      dragRef.current = null;
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    }
  }

  async function handleSave() {
    setSaving(true);
    setStatusMessage(null);
    try {
      const response = await fetch('/api/admin/framing', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          target_key: targetKey,
          image_url: imageUrl,
          frame_width: desktopFrame.width,
          frame_height: desktopFrame.height,
          mobile_frame_width: mobileFrame.width,
          mobile_frame_height: mobileFrame.height,
          desktop_transform: desktopTransform,
          mobile_transform: mobileTransform,
        }),
      });
      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload.error || 'Failed to save framing');
      }
      setStatusMessage('Framing saved for Desktop and Mobile.');
      if (onSaved && payload.framing) onSaved(payload.framing);
    } catch (err) {
      setStatusMessage(err instanceof Error ? err.message : 'Unable to save framing');
    } finally {
      setSaving(false);
    }
  }

  const effectiveScale = baseScale * activeTransform.zoom;

  return (
    <div className="frame-editor">
      <div className="frame-editor__tabs" role="tablist" aria-label="Target viewport frame">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'desktop'}
          className={`btn ${mode === 'desktop' ? 'btn--primary' : 'btn--ghost'}`}
          onClick={() => setMode('desktop')}
        >
          Desktop ({desktopFrame.width}×{desktopFrame.height})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'mobile'}
          className={`btn ${mode === 'mobile' ? 'btn--primary' : 'btn--ghost'}`}
          onClick={() => setMode('mobile')}
        >
          Mobile ({mobileFrame.width}×{mobileFrame.height})
        </button>
      </div>

      <div className="frame-editor__stage-wrap">
        <div
          className="frame-editor__viewport"
          style={{
            width: `${activeFrame.width}px`,
            height: `${activeFrame.height}px`,
            maxWidth: '100%',
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          aria-label="Drag image inside fixed frame"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrl}
            alt="Framing preview"
            className="frame-editor__img"
            draggable={false}
            onLoad={(e) => {
              const img = e.currentTarget;
              if (img.naturalWidth > 0 && img.naturalHeight > 0) {
                const nextNat = { w: img.naturalWidth, h: img.naturalHeight };
                setNaturalSize(nextNat);
                setDesktopTransform((prev) => clampTransform(prev, desktopFrame, nextNat));
                setMobileTransform((prev) => clampTransform(prev, mobileFrame, nextNat));
              }
            }}
            style={{
              width: `${naturalSize.w * effectiveScale}px`,
              height: `${naturalSize.h * effectiveScale}px`,
              transform: `translate(calc(-50% + ${activeTransform.offsetX}px), calc(-50% + ${activeTransform.offsetY}px))`,
            }}
          />
        </div>
      </div>

      <div className="frame-editor__controls">
        <label htmlFor={`zoom-${targetKey}`}>
          Zoom ({activeTransform.zoom.toFixed(2)}×)
        </label>
        <input
          id={`zoom-${targetKey}`}
          type="range"
          min={1}
          max={4}
          step={0.05}
          value={activeTransform.zoom}
          onChange={(e) =>
            updateActiveTransform((prev) => ({
              ...prev,
              zoom: Number(e.target.value),
            }))
          }
        />
        <button
          type="button"
          className="btn btn--ghost"
          onClick={() => updateActiveTransform(() => DEFAULT_TRANSFORM)}
        >
          Reset {mode}
        </button>
        <button type="button" className="btn btn--primary" onClick={handleSave} disabled={saving}>
          {saving ? 'Saving...' : 'Save framing'}
        </button>
      </div>

      {statusMessage && <p className="admin-subtitle">{statusMessage}</p>}
    </div>
  );
}
