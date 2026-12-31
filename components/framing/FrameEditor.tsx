'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Monitor, RotateCcw, Smartphone } from 'lucide-react';
import type { FrameTransform, ImageFramingConfig } from '@/types/database';
import {
  clampFrameTransform,
  getFramedImageStyle,
  type NaturalDimensions,
} from '@/lib/utils/framing';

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
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [isDragging, setIsDragging] = useState(false);
  const [natural, setNatural] = useState<NaturalDimensions>({ width: 0, height: 0 });
  const [desktopTransform, setDesktopTransform] = useState<FrameTransform>(
    initialConfig?.desktop_transform ?? DEFAULT_TRANSFORM
  );
  const [mobileTransform, setMobileTransform] = useState<FrameTransform>(
    initialConfig?.mobile_transform ?? DEFAULT_TRANSFORM
  );
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);

  const spec = viewport === 'desktop' ? desktopFrame : mobileFrame;
  const current = viewport === 'desktop' ? desktopTransform : mobileTransform;

  const maxPreviewWidth = 460;
  const previewScale = Math.min(1, maxPreviewWidth / spec.width);
  const previewWidth = Math.round(spec.width * previewScale);
  const previewHeight = Math.round(spec.height * previewScale);

  const updateCurrent = useCallback(
    (next: FrameTransform) => {
      const clamped = clampFrameTransform(next, natural, spec);
      if (viewport === 'desktop') {
        setDesktopTransform(clamped);
      } else {
        setMobileTransform(clamped);
      }
    },
    [natural, spec, viewport]
  );

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: current.offsetX,
      originY: current.offsetY,
    };
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    const dx = (e.clientX - drag.startX) / previewScale;
    const dy = (e.clientY - drag.startY) / previewScale;
    updateCurrent({
      zoom: current.zoom,
      offsetX: drag.originX + dx,
      offsetY: drag.originY + dy,
    });
  }

  function handlePointerUp(e: React.PointerEvent<HTMLDivElement>) {
    if (dragRef.current?.pointerId === e.pointerId) {
      dragRef.current = null;
      setIsDragging(false);
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    }
  }

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const prevent = (e: TouchEvent) => {
      if (isDragging) e.preventDefault();
    };
    el.addEventListener('touchmove', prevent, { passive: false });
    return () => el.removeEventListener('touchmove', prevent);
  }, [isDragging]);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0 && img.naturalHeight > 0) {
      const nextNat = { width: img.naturalWidth, height: img.naturalHeight };
      setNatural(nextNat);
    }
  }, [imageUrl]);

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

  const imageStyle = getFramedImageStyle(natural, spec, current);

  return (
    <div className="frame-editor">
      <div className="frame-editor__tabs" role="tablist" aria-label="Target viewport frame">
        <button
          type="button"
          role="tab"
          aria-selected={viewport === 'desktop'}
          className={`btn ${viewport === 'desktop' ? 'btn--primary' : 'btn--ghost'}`}
          onClick={() => setViewport('desktop')}
        >
          <Monitor size={16} aria-hidden="true" />
          Desktop ({desktopFrame.width}×{desktopFrame.height})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={viewport === 'mobile'}
          className={`btn ${viewport === 'mobile' ? 'btn--primary' : 'btn--ghost'}`}
          onClick={() => setViewport('mobile')}
        >
          <Smartphone size={16} aria-hidden="true" />
          Mobile ({mobileFrame.width}×{mobileFrame.height})
        </button>
      </div>

      <div className="frame-editor__stage-wrap">
        <div
          ref={containerRef}
          className="frame-editor__viewport"
          style={{
            width: `${previewWidth}px`,
            height: `${previewHeight}px`,
            maxWidth: '100%',
            cursor: isDragging ? 'grabbing' : 'grab',
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          aria-label="Drag image inside fixed frame"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={imgRef}
            src={imageUrl}
            alt="Framing preview"
            draggable={false}
            style={imageStyle}
            onLoad={(e) => {
              const el = e.currentTarget;
              if (el.naturalWidth > 0 && el.naturalHeight > 0) {
                const nextNat = { width: el.naturalWidth, height: el.naturalHeight };
                setNatural(nextNat);
                setDesktopTransform((prev) => clampFrameTransform(prev, nextNat, desktopFrame));
                setMobileTransform((prev) => clampFrameTransform(prev, nextNat, mobileFrame));
              }
            }}
          />
          <div className="frame-editor__crosshair-h" aria-hidden="true" />
          <div className="frame-editor__crosshair-v" aria-hidden="true" />
        </div>
      </div>

      <div className="frame-editor__controls">
        <label htmlFor={`zoom-${targetKey}`}>
          Zoom ({Math.round(current.zoom * 100)}%)
        </label>
        <input
          id={`zoom-${targetKey}`}
          type="range"
          min={1}
          max={3}
          step={0.05}
          value={current.zoom}
          onChange={(e) =>
            updateCurrent({
              ...current,
              zoom: Number(e.target.value),
            })
          }
        />
        <button
          type="button"
          className="btn btn--ghost"
          onClick={() => updateCurrent(DEFAULT_TRANSFORM)}
        >
          <RotateCcw size={15} aria-hidden="true" />
          Reset {viewport}
        </button>
        <button type="button" className="btn btn--primary" onClick={handleSave} disabled={saving}>
          {saving ? 'Saving...' : 'Save framing'}
        </button>
      </div>

      {statusMessage && <p className="admin-subtitle">{statusMessage}</p>}
    </div>
  );
}
