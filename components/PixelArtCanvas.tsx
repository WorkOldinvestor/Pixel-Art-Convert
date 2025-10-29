
import React, { forwardRef, useImperativeHandle, useRef, useEffect } from 'react';
import { type PixelData } from '../types';

interface PixelArtCanvasProps {
  pixelData: PixelData[];
  width: number;
  height: number;
  pixelSize: number;
}

const PixelArtCanvas = forwardRef<HTMLCanvasElement, PixelArtCanvasProps>(
  ({ pixelData, width, height, pixelSize }, ref) => {
    const internalCanvasRef = useRef<HTMLCanvasElement>(null);

    useImperativeHandle(ref, () => internalCanvasRef.current as HTMLCanvasElement);

    useEffect(() => {
      const canvas = internalCanvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      canvas.width = width * pixelSize;
      canvas.height = height * pixelSize;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      pixelData.forEach(({ x, y, color }) => {
        ctx.fillStyle = color;
        ctx.fillRect(x * pixelSize, y * pixelSize, pixelSize, pixelSize);
      });
    }, [pixelData, width, height, pixelSize]);

    return (
      <canvas
        ref={internalCanvasRef}
        className="w-full h-auto object-contain rounded-lg bg-gray-900"
        style={{ imageRendering: 'pixelated' }}
      />
    );
  }
);

PixelArtCanvas.displayName = 'PixelArtCanvas';

export default PixelArtCanvas;
