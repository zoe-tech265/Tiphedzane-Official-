/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type MediaType = 'image' | 'video' | 'pdf' | 'doc' | 'excel' | 'ppt' | 'logo' | 'icon' | 'zip';

export type MediaFolder = 
  | 'Images' 
  | 'Videos' 
  | 'Documents' 
  | 'Spreadsheets' 
  | 'Presentations' 
  | 'Logos' 
  | 'Icons' 
  | 'Archives';

export interface MediaVersion {
  version: number;
  url: string;
  timestamp: string;
  size?: string;
}

export interface MediaAsset {
  id: string;
  name: string;
  url: string;
  type: MediaType;
  folder: MediaFolder;
  size: string;
  dimensions?: string;
  altText?: string;
  caption?: string;
  copyright?: string;
  createdAt: string;
  updatedAt: string;
  versions?: MediaVersion[];
  provider: 'local' | 'cloudinary' | 's3' | 'gcs';
  tags?: string[];
  usedInCount?: number;
}

export interface CloudStorageConfig {
  provider: 'local' | 'cloudinary' | 's3' | 'gcs';
  cloudinaryCloudName?: string;
  cloudinaryApiKey?: string;
  s3Bucket?: string;
  s3Region?: string;
  gcsBucket?: string;
}

export interface BrokenLinkItem {
  field: string;
  url: string;
  status: 'missing' | 'broken' | 'ok';
  suggestedReplacement?: string;
}

export interface LinkScanReport {
  scannedCount: number;
  brokenCount: number;
  unusedCount: number;
  items: BrokenLinkItem[];
}
