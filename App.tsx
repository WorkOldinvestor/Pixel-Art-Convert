
import React, { useState, useEffect, useCallback, useRef } from 'react';
import ImageUploader from './components/ImageUploader';
import PixelationControls from './components/PixelationControls';
import PixelArtCanvas from './components/PixelArtCanvas';
import DownloadButtons from './components/DownloadButtons';
import { pixelateImage } from './services/pixelationService';
import { COLOR_PALETTES } from './constants';
import { type PixelData } from './types';
import { GithubIcon, MagicWandIcon } from './components/Icons';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<File | null>(null);
  const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);
  const [pixelSize, setPixelSize] = useState<number>(20);
  const [selectedPalette, setSelectedPalette] = useState<string>(Object.keys(COLOR_PALETTES)[0]);
  const [pixelatedData, setPixelatedData] = useState<PixelData[] | null>(null);
  const [imageDimensions, setImageDimensions] = useState<{ width: number; height: number } | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const processImage = useCallback(async () => {
    if (!originalImage) return;

    setIsLoading(true);
    setError(null);
    setPixelatedData(null);
    setImageDimensions(null);

    try {
      const image = new Image();
      image.src = URL.createObjectURL(originalImage);
      await new Promise((resolve, reject) => {
        image.onload = resolve;
        image.onerror = reject;
      });

      const palette = COLOR_PALETTES[selectedPalette];
      const result = await pixelateImage(image, pixelSize, palette);
      
      setPixelatedData(result.pixelData);
      setImageDimensions({ width: result.width, height: result.height });
    } catch (err) {
      setError('Failed to process the image. Please try a different file.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [originalImage, pixelSize, selectedPalette]);

  useEffect(() => {
    if (originalImage) {
      const objectUrl = URL.createObjectURL(originalImage);
      setOriginalImageUrl(objectUrl);
      processImage();
      return () => URL.revokeObjectURL(objectUrl);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [originalImage]);

  useEffect(() => {
    if(originalImage) {
        processImage();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pixelSize, selectedPalette]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-6 pb-4 border-b border-gray-700">
          <div className="flex items-center space-x-3">
            <MagicWandIcon className="h-8 w-8 text-indigo-400" />
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Pixel Art Generator
            </h1>
          </div>
          <a
            href="https://github.com/google/generative-ai-docs/tree/main/app-development/web"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors"
          >
            <GithubIcon className="h-7 w-7" />
          </a>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <aside className="lg:col-span-4 xl:col-span-3 bg-gray-800/50 p-6 rounded-2xl shadow-lg h-fit">
            <h2 className="text-xl font-semibold mb-6">Controls</h2>
            <div className="space-y-8">
              <ImageUploader setOriginalImage={setOriginalImage} />
              {originalImage && (
                <PixelationControls
                  pixelSize={pixelSize}
                  setPixelSize={setPixelSize}
                  selectedPalette={selectedPalette}
                  setSelectedPalette={setSelectedPalette}
                  isDisabled={isLoading}
                />
              )}
            </div>
          </aside>

          <main className="lg:col-span-8 xl:col-span-9 min-h-[60vh] flex flex-col">
            {!originalImage ? (
              <div className="flex-grow flex flex-col items-center justify-center bg-gray-800/50 rounded-2xl p-8 border-2 border-dashed border-gray-600">
                <MagicWandIcon className="h-16 w-16 text-gray-500 mb-4" />
                <h2 className="text-2xl font-semibold text-gray-300">Your Pixel Art Awaits</h2>
                <p className="text-gray-400 mt-2">Upload an image to get started!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                <div className="flex flex-col space-y-4">
                  <h3 className="text-lg font-semibold text-white">Original Image</h3>
                  <div className="aspect-w-1 aspect-h-1 w-full bg-gray-800/50 rounded-xl overflow-hidden flex items-center justify-center p-2">
                    {originalImageUrl && <img src={originalImageUrl} alt="Original upload" className="max-w-full max-h-full object-contain rounded-md" />}
                  </div>
                </div>

                <div className="flex flex-col space-y-4">
                  <h3 className="text-lg font-semibold text-white">Pixelated Result</h3>
                    {isLoading && (
                       <div className="aspect-w-1 aspect-h-1 w-full bg-gray-800/50 rounded-xl flex flex-col items-center justify-center p-2">
                        <svg className="animate-spin h-10 w-10 text-indigo-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <p className="mt-4 text-gray-400">Pixelating...</p>
                       </div>
                    )}
                    {!isLoading && error && (
                         <div className="aspect-w-1 aspect-h-1 w-full bg-red-900/20 text-red-300 border border-red-500 rounded-xl flex items-center justify-center p-4">
                           <p>{error}</p>
                         </div>
                    )}
                    {!isLoading && !error && pixelatedData && imageDimensions && (
                        <div className="w-full">
                           <PixelArtCanvas
                                ref={canvasRef}
                                pixelData={pixelatedData}
                                width={imageDimensions.width}
                                height={imageDimensions.height}
                                pixelSize={pixelSize}
                            />
                            <DownloadButtons
                                canvasRef={canvasRef}
                                pixelData={pixelatedData}
                                originalFileName={originalImage.name}
                            />
                        </div>
                    )}
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default App;
