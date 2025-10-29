
import React from 'react';
import { COLOR_PALETTES } from '../constants';

interface PixelationControlsProps {
  pixelSize: number;
  setPixelSize: (size: number) => void;
  selectedPalette: string;
  setSelectedPalette: (palette: string) => void;
  isDisabled: boolean;
}

const PixelationControls: React.FC<PixelationControlsProps> = ({
  pixelSize,
  setPixelSize,
  selectedPalette,
  setSelectedPalette,
  isDisabled,
}) => {
  return (
    <div className="space-y-6">
      <div>
        <label htmlFor="pixelSize" className="block text-sm font-medium text-gray-300 mb-2">
          Pixel Size: <span className="font-bold text-white">{pixelSize}px</span>
        </label>
        <input
          id="pixelSize"
          type="range"
          min="5"
          max="40"
          step="1"
          value={pixelSize}
          onChange={(e) => setPixelSize(Number(e.target.value))}
          disabled={isDisabled}
          className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
        />
      </div>

      <div>
        <label htmlFor="palette" className="block text-sm font-medium text-gray-300 mb-2">
          Color Palette
        </label>
        <select
          id="palette"
          value={selectedPalette}
          onChange={(e) => setSelectedPalette(e.target.value)}
          disabled={isDisabled}
          className="w-full bg-gray-700 border-gray-600 text-white rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {Object.entries(COLOR_PALETTES).map(([key, palette]) => (
            <option key={key} value={key}>
              {palette.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default PixelationControls;
