
import React from 'react';
import { type PixelData } from '../types';
import { DownloadIcon, CsvIcon } from './Icons';

interface DownloadButtonsProps {
  canvasRef: React.RefObject<HTMLCanvasElement>;
  pixelData: PixelData[];
  originalFileName: string;
}

const DownloadButtons: React.FC<DownloadButtonsProps> = ({ canvasRef, pixelData, originalFileName }) => {
  const getBaseName = (fileName: string) => {
    return fileName.substring(0, fileName.lastIndexOf('.')) || fileName;
  };

  const handleDownloadImage = () => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `${getBaseName(originalFileName)}_pixelated.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadCsv = () => {
    if (pixelData.length === 0) return;
    
    let csvContent = "data:text/csv;charset=utf-8,x,y,hex_color\n";
    pixelData.forEach(p => {
        csvContent += `${p.x},${p.y},${p.color}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `${getBaseName(originalFileName)}_pixels.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="mt-4 flex flex-col sm:flex-row gap-3">
      <button
        onClick={handleDownloadImage}
        className="flex-1 inline-flex items-center justify-center px-4 py-2 bg-indigo-600 border border-transparent rounded-md font-semibold text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-gray-900 transition"
      >
        <DownloadIcon className="w-5 h-5 mr-2" />
        Download Image
      </button>
      <button
        onClick={handleDownloadCsv}
        className="flex-1 inline-flex items-center justify-center px-4 py-2 bg-gray-700 border border-transparent rounded-md font-semibold text-white hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 focus:ring-offset-gray-900 transition"
      >
        <CsvIcon className="w-5 h-5 mr-2" />
        Download CSV
      </button>
    </div>
  );
};

export default DownloadButtons;
