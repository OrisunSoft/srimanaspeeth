'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { CloseIcon } from './Icons';

export const FRAME_PRESETS = [
  { id: 'hero', label: 'Hero Banner (1024:434)', ratio: 1024 / 434, outWidth: 1280 },
  { id: 'poster', label: 'Event Poster (3:4)', ratio: 3 / 4, outWidth: 900 },
  { id: 'square', label: 'Gau Seva / QR / Card (1:1)', ratio: 1, outWidth: 900 },
  { id: 'landscape16_9', label: 'Wide Card (16:9)', ratio: 16 / 9, outWidth: 1280 },
  { id: 'photo4_3', label: 'Gallery Photo (4:3)', ratio: 4 / 3, outWidth: 1200 },
  { id: 'logo', label: 'Header Logo (16:5)', ratio: 16 / 5, outWidth: 800 },
  { id: 'free', label: 'Original Ratio', ratio: null, outWidth: 1280 }
];

/**
 * Interactive Aspect-Ratio Image Frame & Cropper Modal.
 * Crops and exports the selected file at the chosen card visual ratio.
 */
export default function ImageCropperModal({
  file,
  defaultPreset = 'square',
  title = 'तस्वीर फ्रेम एवं क्रॉप करें (Select Frame & Crop Image)',
  onCancel,
  onConfirm
}) {
  const [imgSrc, setImgSrc] = useState(null);
  const [imgDims, setImgDims] = useState({ width: 0, height: 0 });
  const [presetId, setPresetId] = useState(defaultPreset);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [bgColor, setBgColor] = useState('#2B0808');
  const [dragging, setDragging] = useState(false);
  const [exporting, setExporting] = useState(false);

  const dragStartRef = useRef({ x: 0, y: 0, ox: 0, oy: 0 });
  const imgRef = useRef(null);

  useEffect(() => {
    setPresetId(defaultPreset);
  }, [defaultPreset, file]);

  useEffect(() => {
    if (!file) {
      setImgSrc(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setImgSrc(url);
    setZoom(1);
    setOffset({ x: 0, y: 0 });
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const activePreset = FRAME_PRESETS.find(p => p.id === presetId) || FRAME_PRESETS[2];
  const naturalRatio = imgDims.width && imgDims.height ? imgDims.width / imgDims.height : 1;
  const targetRatio = activePreset.ratio || naturalRatio;

  // Stage preview dimensions capped to fit nicely inside modal
  const maxW = 460;
  const maxH = 340;
  let stageW = maxW;
  let stageH = stageW / targetRatio;
  if (stageH > maxH) {
    stageH = maxH;
    stageW = stageH * targetRatio;
  }

  // Base cover scale vs contain scale
  const coverScale = imgDims.width && imgDims.height
    ? Math.max(stageW / imgDims.width, stageH / imgDims.height)
    : 1;
  const containScale = imgDims.width && imgDims.height
    ? Math.min(stageW / imgDims.width, stageH / imgDims.height)
    : 1;

  const drawScale = coverScale * zoom;
  const dispW = imgDims.width * drawScale;
  const dispH = imgDims.height * drawScale;

  const handleFitFull = () => {
    if (!coverScale || !containScale) return;
    const fitZoom = Math.max(0.35, Number((containScale / coverScale).toFixed(2)));
    setZoom(fitZoom);
    setOffset({ x: 0, y: 0 });
  };

  const handleReset = () => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  };

  const handlePointerDown = (e) => {
    e.preventDefault();
    setDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY, ox: offset.x, oy: offset.y };
  };

  const handlePointerMove = useCallback((e) => {
    if (!dragging) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setOffset({ x: dragStartRef.current.ox + dx, y: dragStartRef.current.oy + dy });
  }, [dragging]);

  const handlePointerUp = useCallback(() => {
    setDragging(false);
  }, []);

  useEffect(() => {
    if (!dragging) return;
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [dragging, handlePointerMove, handlePointerUp]);

  const handleApplyCrop = async () => {
    if (!imgRef.current || !file) return;
    setExporting(true);
    try {
      const outW = activePreset.outWidth;
      const outH = Math.round(outW / targetRatio);
      const canvas = document.createElement('canvas');
      canvas.width = outW;
      canvas.height = outH;
      const ctx = canvas.getContext('2d');

      if (bgColor !== 'transparent') {
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, outW, outH);
      }

      const ratioFactor = outW / stageW;
      const renderW = dispW * ratioFactor;
      const renderH = dispH * ratioFactor;
      const renderX = (outW - renderW) / 2 + offset.x * ratioFactor;
      const renderY = (outH - renderH) / 2 + offset.y * ratioFactor;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(imgRef.current, renderX, renderY, renderW, renderH);

      const isPng = file.type === 'image/png' || bgColor === 'transparent';
      const outMime = isPng ? 'image/png' : 'image/jpeg';
      const ext = isPng ? '.png' : '.jpg';
      const baseName = (file.name || 'image').replace(/\.[^.]+$/, '');

      canvas.toBlob(
        (blob) => {
          setExporting(false);
          if (!blob) return;
          const croppedFile = new File([blob], `${baseName}-cropped${ext}`, { type: outMime });
          const previewUrl = URL.createObjectURL(croppedFile);
          onConfirm(croppedFile, previewUrl);
        },
        outMime,
        0.92
      );
    } catch (err) {
      console.error('Crop error:', err);
      setExporting(false);
    }
  };

  if (!file || !imgSrc) return null;

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(15, 4, 4, 0.78)',
      zIndex: 2000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '16px'
    }}>
      <div style={{
        background: '#FFFFFF',
        borderRadius: '14px',
        width: '100%',
        maxWidth: '640px',
        maxHeight: '94vh',
        overflowY: 'auto',
        padding: '22px',
        border: '2px solid var(--gold)',
        boxShadow: '0 24px 50px rgba(0,0,0,0.45)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #ECE6DE', paddingBottom: '10px', marginBottom: '14px' }}>
          <h3 style={{ color: 'var(--maroon)', margin: 0, fontSize: '1.1rem' }}>{title}</h3>
          <button type="button" onClick={onCancel} style={{ background: 'transparent', cursor: 'pointer' }}>
            <CloseIcon size={20} color="var(--text-muted)" />
          </button>
        </div>

        {/* Aspect Ratio Preset Pills */}
        <div style={{ marginBottom: '12px' }}>
          <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--brown)', marginBottom: '6px' }}>
            फ्रेम अनुपात चुनें (Select Card Frame Ratio):
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {FRAME_PRESETS.map(p => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setPresetId(p.id);
                  setZoom(1);
                  setOffset({ x: 0, y: 0 });
                }}
                style={{
                  padding: '5px 11px',
                  borderRadius: '16px',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  background: presetId === p.id ? 'var(--maroon)' : 'var(--cream)',
                  color: presetId === p.id ? '#FFF' : 'var(--brown)',
                  border: presetId === p.id ? '1px solid var(--gold)' : '1px solid #D6CEBE'
                }}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Crop Stage */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '14px', background: '#F3EFE9', padding: '12px', borderRadius: '10px' }}>
          <div
            onPointerDown={handlePointerDown}
            style={{
              position: 'relative',
              width: `${Math.round(stageW)}px`,
              height: `${Math.round(stageH)}px`,
              overflow: 'hidden',
              background: bgColor === 'transparent' ? 'repeating-conic-gradient(#ddd 0% 25%, #fff 0% 50%) 50% / 16px 16px' : bgColor,
              border: '2px solid var(--gold)',
              borderRadius: '6px',
              cursor: dragging ? 'grabbing' : 'grab',
              touchAction: 'none',
              userSelect: 'none'
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              ref={imgRef}
              src={imgSrc}
              alt="Crop Preview"
              draggable={false}
              onLoad={(e) => setImgDims({ width: e.currentTarget.naturalWidth, height: e.currentTarget.naturalHeight })}
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: `${dispW}px`,
                height: `${dispH}px`,
                maxWidth: 'none',
                maxHeight: 'none',
                transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px))`,
                pointerEvents: 'none'
              }}
            />
            {/* Rule-of-thirds guide overlay */}
            <div style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              border: '1px dashed rgba(255,255,255,0.45)',
              boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.15)'
            }} />
          </div>
        </div>

        {/* Controls: Zoom, Fit Full, Background Color */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px', fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 600, color: 'var(--brown)', minWidth: '65px' }}>Zoom ({zoom.toFixed(2)}x):</span>
            <input
              type="range"
              min="0.4"
              max="3"
              step="0.05"
              value={zoom}
              onChange={(e) => setZoom(parseFloat(e.target.value))}
              style={{ flex: 1, minWidth: '140px', accentColor: 'var(--maroon)' }}
            />
            <button type="button" onClick={handleFitFull} style={{ padding: '4px 10px', borderRadius: '6px', border: '1px solid var(--gold)', background: 'var(--cream)', fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer' }}>
              पूर्ण तस्वीर फिट (Fit All)
            </button>
            <button type="button" onClick={handleReset} style={{ padding: '4px 10px', borderRadius: '6px', border: '1px solid #D6CEBE', background: '#FFF', fontSize: '0.78rem', cursor: 'pointer' }}>
              रीसेट
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 600, color: 'var(--brown)' }}>पृष्ठभूमि (Bg Fill):</span>
            {[
              { id: '#2B0808', label: 'Maroon' },
              { id: '#FFFFFF', label: 'White (QR)' },
              { id: '#FFF8E9', label: 'Cream' },
              { id: 'transparent', label: 'Transparent (PNG)' }
            ].map(bg => (
              <button
                key={bg.id}
                type="button"
                onClick={() => setBgColor(bg.id)}
                style={{
                  padding: '3px 9px',
                  borderRadius: '10px',
                  fontSize: '0.74rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: bgColor === bg.id ? '2px solid var(--maroon)' : '1px solid #D6CEBE',
                  background: '#FFF'
                }}
              >
                {bg.label}
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', borderTop: '1px solid #ECE6DE', paddingTop: '12px' }}>
          <button
            type="button"
            onClick={() => onConfirm(file, URL.createObjectURL(file))}
            style={{ padding: '8px 14px', borderRadius: '6px', border: '1px solid #D6CEBE', background: '#FAFAF8', fontSize: '0.84rem', cursor: 'pointer' }}
          >
            बिना क्रॉप किए मूल अपलोड करें (Keep Original)
          </button>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button type="button" onClick={onCancel} style={{ padding: '8px 16px', borderRadius: '6px', border: '1px solid #D6CEBE', background: '#FFF', cursor: 'pointer' }}>
              रद्द करें
            </button>
            <button
              type="button"
              disabled={exporting}
              onClick={handleApplyCrop}
              className="btn-primary"
              style={{ padding: '8px 22px', cursor: 'pointer' }}
            >
              {exporting ? 'प्रोसेस हो रहा है...' : 'क्रॉप लागू करें (Apply Crop)'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
