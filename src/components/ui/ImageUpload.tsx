'use client';

import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { formatFileSize } from '@/lib/utils';

interface ImageUploadProps {
  onUpload: (files: File[]) => void;
  multiple?: boolean;
  accept?: string;
  maxSize?: number;
  preview?: string | null;
  label?: string;
}

export default function ImageUpload({
  onUpload,
  multiple = false,
  accept = 'image/*',
  maxSize = 10 * 1024 * 1024,
  preview = null,
  label = 'Upload Image',
}: ImageUploadProps) {
  const [previews, setPreviews] = useState<string[]>(preview ? [preview] : []);
  const [dragActive, setDragActive] = useState(false);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const validFiles = acceptedFiles.filter((f) => f.size <= maxSize);
      if (validFiles.length < acceptedFiles.length) {
        alert(`Some files exceed the ${formatFileSize(maxSize)} limit and were skipped.`);
      }
      const newPreviews = validFiles.map((f) => URL.createObjectURL(f));
      setPreviews(multiple ? [...previews, ...newPreviews] : newPreviews);
      onUpload(validFiles);
    },
    [onUpload, multiple, maxSize, previews]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple,
    accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.bmp', '.tiff'] },
    maxSize,
    onDragEnter: () => setDragActive(true),
    onDragLeave: () => setDragActive(false),
    onDropAccepted: () => setDragActive(false),
  });

  const removePreview = (index: number) => {
    setPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-3">
      <div
        {...getRootProps()}
        className={`relative border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-300 ${
          dragActive || isDragActive
            ? 'border-gold-500 bg-gold-500/10'
            : 'border-charcoal-500 hover:border-charcoal-400 bg-charcoal-800/50'
        }`}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-charcoal-700 flex items-center justify-center">
            <svg className="w-6 h-6 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-white font-medium">{label}</p>
            <p className="text-xs text-charcoal-400 mt-1">
              Drag & drop or click to browse
            </p>
            <p className="text-xs text-charcoal-500 mt-1">
              {multiple ? 'Multiple files' : 'Single file'} • Max {formatFileSize(maxSize)}
            </p>
          </div>
        </div>
      </div>

      {previews.length > 0 && (
        <div className={`grid gap-3 ${multiple ? 'grid-cols-3 sm:grid-cols-4' : 'grid-cols-1'}`}>
          {previews.map((src, i) => (
            <div key={i} className="relative group rounded-xl overflow-hidden aspect-square">
              <img src={src} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); removePreview(i); }}
                  className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-white"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
