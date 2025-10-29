
import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadIcon } from './Icons';

interface ImageUploaderProps {
  setOriginalImage: (file: File | null) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ setOriginalImage }) => {
  const [fileName, setFileName] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      setOriginalImage(file);
      setFileName(file.name);
    }
  }, [setOriginalImage]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/jpeg': [],
      'image/png': [],
      'image/webp': [],
    },
    multiple: false,
  });

  return (
    <div className="flex flex-col items-center w-full">
      <div
        {...getRootProps()}
        className={`w-full p-6 border-2 border-dashed rounded-lg cursor-pointer transition-colors duration-200 ${
          isDragActive ? 'border-indigo-400 bg-indigo-900/20' : 'border-gray-600 hover:border-gray-500'
        }`}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center justify-center text-center">
          <UploadIcon className="w-10 h-10 mb-3 text-gray-500" />
          {isDragActive ? (
            <p className="text-indigo-300">Drop the image here ...</p>
          ) : (
            <>
              <p className="text-gray-400">
                <span className="font-semibold text-indigo-400">Click to upload</span> or drag and drop
              </p>
              <p className="text-xs text-gray-500 mt-1">PNG, JPG, or WEBP</p>
            </>
          )}
        </div>
      </div>
      {fileName && (
        <div className="mt-3 text-sm text-gray-400 truncate w-full text-center" title={fileName}>
          File: <span className="font-medium text-gray-300">{fileName}</span>
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
