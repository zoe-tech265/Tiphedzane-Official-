/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * Asset Upload Picker Component for TICOSO CMS
 * Replaces plain URL input boxes with direct file upload, drag-and-drop, progress bar, and Media Library integration.
 */

import React, { useState, useRef } from 'react';
import * as Icons from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { convertGoogleDriveUrl } from '../utils/imageUtils';
import { SafeImage } from './GlobalComponents';

function formatBytes(bytes: number, decimals = 2) {
  if (!+bytes) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
}

const uploadFileToStorage = async (file: File, path: string[], onProgress: (p: number) => void) => {
  return new Promise<{success: boolean, publicUrl?: string, message?: string, error?: string}>((resolve) => {
    onProgress(20);
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        onProgress(50);
        const base64Data = reader.result as string;
        const token = localStorage.getItem('auth_token') || localStorage.getItem('ticoso_jwt_token');

        const res = await fetch('/api/media/upload', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(token ? { 'Authorization': `Bearer ${token}` } : {})
          },
          body: JSON.stringify({
            filename: file.name,
            base64Data,
            mimeType: file.type,
            folder: path[0] || 'Uploads',
            altText: file.name
          })
        });

        onProgress(90);
        const data = await res.json();
        onProgress(100);

        if (res.ok && data.success && data.publicUrl) {
          resolve({
            success: true,
            publicUrl: data.publicUrl,
            message: data.message || 'File uploaded successfully'
          });
        } else {
          resolve({
            success: false,
            error: data.error || 'Failed to upload file to TICOSO server'
          });
        }
      } catch (err: any) {
        resolve({
          success: false,
          error: err?.message || 'Network error during upload'
        });
      }
    };
    reader.onerror = () => {
      resolve({ success: false, error: 'Failed to read file from disk' });
    };
    reader.readAsDataURL(file);
  });
};

interface AssetUploadPickerProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  imagePosition?: string;
  onPositionChange?: (pos: string) => void;
  accept?: string;
  mediaType?: 'image' | 'document' | 'video' | 'all';
  placeholder?: string;
  helpText?: string;
}

export const AssetUploadPicker: React.FC<AssetUploadPickerProps> = ({
  label,
  value,
  onChange,
  imagePosition,
  onPositionChange,
  accept = 'image/*,application/pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.mp4,.zip',
  mediaType = 'image',
  placeholder = 'Select or upload file...',
  helpText,
}) => {
  const { openMediaLibrary } = useContent();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [uploadMessage, setUploadMessage] = useState<string | null>(null);
  const [showManualUrl, setShowManualUrl] = useState<boolean>(false);
  const [showCropControls, setShowCropControls] = useState<boolean>(false);

  // Local fallback position if onPositionChange is not supplied
  const [internalPos, setInternalPos] = useState<string>('top');
  const currentPos = imagePosition || internalPos;

  const handlePosUpdate = (pos: string) => {
    if (onPositionChange) {
      onPositionChange(pos);
    } else {
      setInternalPos(pos);
    }
  };

  // File Upload Processing
  const processFileUpload = async (file: File) => {
    setIsUploading(true);
    setProgress(15);
    setUploadMessage(`Processing ${file.name} (${formatBytes(file.size)})...`);

    const res = await uploadFileToStorage(file, [], (p) => setProgress(p));

    setIsUploading(false);
    setProgress(0);

    if (res.success && res.publicUrl) {
      onChange(res.publicUrl);
      setUploadMessage(res.message || '✅ File uploaded successfully!');
      setTimeout(() => setUploadMessage(null), 4000);
    } else {
      setUploadMessage(`❌ ${res.error || 'Failed to upload file'}`);
      setTimeout(() => setUploadMessage(null), 5000);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFileUpload(e.target.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFileUpload(e.dataTransfer.files[0]);
    }
  };

  const displayUrl = convertGoogleDriveUrl(value || '');
  const isImage = mediaType === 'image' || displayUrl.match(/\.(jpeg|jpg|png|webp|gif|svg)(\?.*)?$/i) || displayUrl.includes('cloudinary.com') || displayUrl.includes('images.unsplash.com');
  const isPdf = displayUrl.endsWith('.pdf') || displayUrl.includes('pdf');

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">{label}</label>
        <button
          type="button"
          onClick={() => setShowManualUrl(!showManualUrl)}
          className="text-[10px] font-semibold text-slate-500 hover:text-slate-800 underline transition-colors"
        >
          {showManualUrl ? 'Hide URL field' : 'Edit URL directly'}
        </button>
      </div>

      {/* Hidden File Input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept={accept}
        className="hidden"
      />

      {/* Dropzone & Preview Box */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-2xl p-3 transition-all ${
          isDragging
            ? 'border-emerald-500 bg-emerald-50/80 scale-[1.01]'
            : 'border-slate-200 bg-slate-50 hover:bg-slate-100/80'
        }`}
      >
        {/* Upload Progress Bar Overlay */}
        {isUploading && (
          <div className="absolute inset-0 bg-white/95 backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center p-4 z-20 space-y-2">
            <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-200">
              <div
                className="bg-gradient-to-r from-emerald-500 to-teal-600 h-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
              <Icons.Loader2 className="w-4 h-4 animate-spin text-emerald-600" />
              <span>Uploading to Cloud Storage ({progress}%)</span>
            </div>
          </div>
        )}

        {/* Current Asset Display or Upload Empty State */}
        {value ? (
          <div className="space-y-2">
            <div className="flex items-start gap-3">
              {/* Thumbnail / Icon */}
              <div className="w-16 h-16 rounded-xl border border-slate-200 bg-white overflow-hidden shrink-0 flex items-center justify-center shadow-sm relative group">
                {isImage ? (
                  <SafeImage
                    src={displayUrl}
                    alt="Selected media preview"
                    imagePosition={currentPos}
                    className="w-full h-full object-cover"
                  />
                ) : isPdf ? (
                  <div className="flex flex-col items-center text-rose-600">
                    <Icons.FileText className="w-6 h-6" />
                    <span className="text-[9px] font-extrabold uppercase mt-0.5">PDF</span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center text-emerald-600">
                    <Icons.File className="w-6 h-6" />
                    <span className="text-[9px] font-extrabold uppercase mt-0.5">FILE</span>
                  </div>
                )}
              </div>

              {/* Asset URL & Actions */}
              <div className="flex-1 min-w-0 space-y-1">
                <p className="text-xs font-mono font-medium text-slate-700 truncate bg-white px-2 py-1 rounded-lg border border-slate-200">
                  {value}
                </p>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 text-[11px] font-bold flex items-center gap-1 shadow-sm transition-all"
                  >
                    <Icons.Upload className="w-3 h-3" />
                    <span>Upload</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => openMediaLibrary((url) => onChange(url))}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 text-white hover:bg-slate-900 text-[11px] font-bold flex items-center gap-1 shadow-sm transition-all"
                  >
                    <Icons.FolderKanban className="w-3 h-3" />
                    <span>Library</span>
                  </button>

                  {isImage && (
                    <button
                      type="button"
                      onClick={() => setShowCropControls(!showCropControls)}
                      className={`px-2 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 transition-all ${
                        showCropControls
                          ? 'bg-amber-100 text-amber-900 border border-amber-300'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
                      }`}
                    >
                      <Icons.Crop className="w-3 h-3 text-amber-600" />
                      <span>Crop / Focus</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onChange('')}
                    className="px-2 py-1 rounded-lg text-rose-600 hover:bg-rose-50 text-[11px] font-semibold transition-colors ml-auto"
                    title="Clear asset"
                  >
                    <Icons.Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Manual Image Crop & Focus Position Adjuster */}
            {isImage && (showCropControls || onPositionChange) && (
              <div className="p-3 bg-white border border-slate-200 rounded-xl space-y-2 mt-2 shadow-xs animate-fadeIn">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-slate-700 flex items-center gap-1">
                    <Icons.Move className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Manual Image Crop & Forehead Focus</span>
                  </span>
                  <span className="font-mono text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    {currentPos === 'top' || currentPos === 'center 10%'
                      ? '👤 Forehead / Top'
                      : currentPos === 'center' || currentPos === 'center center'
                      ? '🎯 Center'
                      : currentPos === 'bottom'
                      ? '⬇️ Bottom'
                      : currentPos === 'contain'
                      ? '🖼️ Fit (No Crop)'
                      : currentPos}
                  </span>
                </div>

                {/* Quick Focal Presets */}
                <div className="grid grid-cols-4 gap-1.5">
                  <button
                    type="button"
                    onClick={() => handlePosUpdate('top')}
                    className={`py-1 px-1.5 rounded-lg text-[10px] font-bold border transition-all text-center ${
                      currentPos === 'top' || currentPos === 'center 10%' || currentPos === 'center 15%'
                        ? 'bg-emerald-600 text-white border-emerald-700 shadow-xs'
                        : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200'
                    }`}
                  >
                    👤 Forehead Focus
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePosUpdate('center')}
                    className={`py-1 px-1.5 rounded-lg text-[10px] font-bold border transition-all text-center ${
                      currentPos === 'center' || currentPos === 'center center'
                        ? 'bg-emerald-600 text-white border-emerald-700 shadow-xs'
                        : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200'
                    }`}
                  >
                    🎯 Center
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePosUpdate('bottom')}
                    className={`py-1 px-1.5 rounded-lg text-[10px] font-bold border transition-all text-center ${
                      currentPos === 'bottom'
                        ? 'bg-emerald-600 text-white border-emerald-700 shadow-xs'
                        : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200'
                    }`}
                  >
                    ⬇️ Bottom
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePosUpdate('contain')}
                    className={`py-1 px-1.5 rounded-lg text-[10px] font-bold border transition-all text-center ${
                      currentPos === 'contain'
                        ? 'bg-emerald-600 text-white border-emerald-700 shadow-xs'
                        : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200'
                    }`}
                  >
                    🖼️ Fit Entire
                  </button>
                </div>

                {/* Fine-Tuning Vertical Focus Slider (0% = Top of Head, 100% = Feet/Bottom) */}
                <div className="pt-1.5 space-y-1">
                  <div className="flex justify-between text-[10px] font-medium text-slate-500">
                    <span>⬆️ Forehead (0%)</span>
                    <span>Center (50%)</span>
                    <span>⬇️ Bottom (100%)</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    value={
                      currentPos === 'top' ? 10 :
                      currentPos === 'center' ? 50 :
                      currentPos === 'bottom' ? 90 :
                      currentPos.includes('%') ? parseInt(currentPos.split(' ')[1] || '50') : 15
                    }
                    onChange={(e) => handlePosUpdate(`center ${e.target.value}%`)}
                    className="w-full accent-emerald-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
                  />
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Empty State Dropzone */
          <div className="text-center py-3 space-y-2">
            <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-500/20">
              <Icons.UploadCloud className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-700">Drag & Drop file here, or click to upload</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Supports Images, PDFs, Docs, Videos up to 50MB</p>
            </div>
            <div className="flex items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all"
              >
                <Icons.Upload className="w-3.5 h-3.5" />
                <span>Upload File</span>
              </button>
              <button
                type="button"
                onClick={() => openMediaLibrary((url) => onChange(url))}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all"
              >
                <Icons.FolderKanban className="w-3.5 h-3.5" />
                <span>Media Library</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Upload Notification Message */}
      {uploadMessage && (
        <div className="p-2 bg-slate-900 text-white text-[11px] rounded-xl font-mono flex items-center justify-between shadow-md animate-fade-in">
          <span className="truncate">{uploadMessage}</span>
          <button type="button" onClick={() => setUploadMessage(null)} className="text-slate-400 hover:text-white ml-2">
            <Icons.X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Manual URL Input Field (Collapsible) */}
      {showManualUrl && (
        <div className="pt-1">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full p-2 bg-white border border-slate-200 rounded-xl text-xs font-mono focus:ring-2 focus:ring-emerald-500"
          />
        </div>
      )}

      {helpText && <p className="text-[11px] text-slate-500">{helpText}</p>}
    </div>
  );
};
