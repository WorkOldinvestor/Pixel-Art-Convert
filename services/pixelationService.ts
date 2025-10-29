
import { type Color, type Palette, type PixelData } from '../types';

// Utility to convert a hex color string to an RGB array
const hexToRgb = (hex: string): Color => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? [
        parseInt(result[1], 16),
        parseInt(result[2], 16),
        parseInt(result[3], 16),
      ]
    : [0, 0, 0];
};

// Calculates the squared Euclidean distance between two RGB colors
const colorDistance = (c1: Color, c2: Color): number => {
  const [r1, g1, b1] = c1;
  const [r2, g2, b2] = c2;
  return (r1 - r2) ** 2 + (g1 - g2) ** 2 + (b1 - b2) ** 2;
};

// Finds the closest color in a palette to a given color
const findClosestColor = (color: Color, paletteRgb: Color[]): Color => {
  let minDistance = Infinity;
  let closestColor = paletteRgb[0];

  for (const paletteColor of paletteRgb) {
    const distance = colorDistance(color, paletteColor);
    if (distance < minDistance) {
      minDistance = distance;
      closestColor = paletteColor;
    }
  }
  return closestColor;
};

// Converts an RGB array back to a hex string
const rgbToHex = (r: number, g: number, b: number): string => {
  return '#' + [r, g, b].map(x => {
    const hex = x.toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  }).join('');
};

/**
 * Pixelates an image based on a specified pixel size and color palette.
 */
export const pixelateImage = async (
  image: HTMLImageElement,
  pixelSize: number,
  palette: Palette
): Promise<{ pixelData: PixelData[], width: number, height: number }> => {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) {
        throw new Error('Could not get canvas context');
    }

    const outputWidth = Math.floor(image.width / pixelSize);
    const outputHeight = Math.floor(image.height / pixelSize);
    
    // Set canvas size to the original image to draw it
    canvas.width = image.width;
    canvas.height = image.height;
    ctx.drawImage(image, 0, 0);

    const paletteRgb = palette.colors.map(hexToRgb);
    const pixelData: PixelData[] = [];

    for (let y = 0; y < outputHeight; y++) {
      for (let x = 0; x < outputWidth; x++) {
        const startX = x * pixelSize;
        const startY = y * pixelSize;

        // Get the image data for the current block
        const blockData = ctx.getImageData(startX, startY, pixelSize, pixelSize).data;
        let r = 0, g = 0, b = 0;
        const pixelCount = blockData.length / 4;

        for (let i = 0; i < blockData.length; i += 4) {
          r += blockData[i];
          g += blockData[i + 1];
          b += blockData[i + 2];
        }

        const avgR = Math.floor(r / pixelCount);
        const avgG = Math.floor(g / pixelCount);
        const avgB = Math.floor(b / pixelCount);

        const closestColor = findClosestColor([avgR, avgG, avgB], paletteRgb);
        const hexColor = rgbToHex(closestColor[0], closestColor[1], closestColor[2]);

        pixelData.push({ x, y, color: hexColor });
      }
    }
    
    resolve({ pixelData, width: outputWidth, height: outputHeight });
  });
};
