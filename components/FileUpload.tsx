
import React, { useRef } from 'react';
import { UploadIcon, DocumentIcon } from './icons';

interface FileUploadProps {
  label: string;
  onFileSelect: (file: File | null) => void;
  acceptedTypes: string;
  file: File | null;
}

const FileUpload: React.FC<FileUploadProps> = ({ label, onFileSelect, acceptedTypes, file }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      onFileSelect(event.target.files[0]);
    } else {
      onFileSelect(null);
    }
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
      onFileSelect(event.dataTransfer.files[0]);
      event.dataTransfer.clearData();
    }
  };
  
  return (
    <div>
      <label className="block text-sm font-medium text-gray-400 mb-2">{label}</label>
      <div
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className="flex justify-center items-center w-full h-48 px-6 transition bg-gray-700/50 border-2 border-dashed border-gray-600 rounded-md appearance-none cursor-pointer hover:border-purple-400 focus:outline-none"
      >
        <input
          type="file"
          ref={inputRef}
          onChange={handleFileChange}
          accept={acceptedTypes}
          className="sr-only"
        />
        {file ? (
          <div className="text-center">
            <DocumentIcon className="mx-auto h-12 w-12 text-green-400" />
            <p className="mt-2 text-sm font-medium text-gray-300">{file.name}</p>
            <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
          </div>
        ) : (
          <div className="text-center">
             <UploadIcon className="mx-auto h-12 w-12 text-gray-500" />
            <p className="mt-2 text-sm font-medium text-gray-300">
              <span className="text-purple-400">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-gray-500">Max file size 1GB</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FileUpload;
