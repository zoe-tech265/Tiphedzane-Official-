export const DEFAULT_AVATAR_PLACEHOLDER = 'data:image/svg+xml;utf8,' + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400" fill="none">
  <rect width="400" height="400" fill="#f1f5f9"/>
  <circle cx="200" cy="150" r="55" fill="#cbd5e1"/>
  <path d="M100 320C100 250 140 220 200 220C260 220 300 250 300 320V340H100V320Z" fill="#cbd5e1"/>
  <rect x="16" y="16" width="368" height="368" rx="16" stroke="#059669" stroke-width="2" stroke-dasharray="6 6" opacity="0.3"/>
  <text x="200" y="365" text-anchor="middle" fill="#64748b" font-family="sans-serif" font-size="12" font-weight="600">TICOSO Staff / Pending Update</text>
</svg>
`);

export const DEFAULT_STORY_PLACEHOLDER = 'data:image/svg+xml;utf8,' + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500" fill="none">
  <rect width="800" height="500" fill="#f8fafc"/>
  <rect x="12" y="12" width="776" height="476" rx="16" stroke="#059669" stroke-width="2" stroke-dasharray="6 6" opacity="0.35"/>
  <circle cx="400" cy="200" r="45" fill="#059669" opacity="0.12"/>
  <path d="M380 185C385 185 390 180 390 175C390 170 385 165 380 165C375 165 370 170 370 175C370 180 375 185 380 185Z" fill="#059669"/>
  <path d="M365 215L385 195L400 210L415 190L435 215H365Z" fill="#059669"/>
  <text x="400" y="275" text-anchor="middle" fill="#0f172a" font-family="sans-serif" font-size="16" font-weight="700">Community Impact Documentation</text>
  <text x="400" y="300" text-anchor="middle" fill="#64748b" font-family="sans-serif" font-size="13">TICOSO Field Story (Pending Image Upload)</text>
</svg>
`);

export const DEFAULT_BOARD_PLACEHOLDER = 'data:image/svg+xml;utf8,' + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400" fill="none">
  <rect width="400" height="400" fill="#f8fafc"/>
  <circle cx="200" cy="150" r="55" fill="#94a3b8"/>
  <path d="M100 320C100 250 140 220 200 220C260 220 300 250 300 320V340H100V320Z" fill="#94a3b8"/>
  <rect x="16" y="16" width="368" height="368" rx="16" stroke="#0284c7" stroke-width="2" stroke-dasharray="6 6" opacity="0.3"/>
  <text x="200" y="365" text-anchor="middle" fill="#64748b" font-family="sans-serif" font-size="12" font-weight="600">Board Member / Pending Update</text>
</svg>
`);

export const NEUTRAL_IMAGE_PLACEHOLDER = 'data:image/svg+xml;utf8,' + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500" fill="none">
  <rect width="800" height="500" fill="#f8fafc"/>
  <rect x="2" y="2" width="796" height="496" rx="12" stroke="#e2e8f0" stroke-width="2" stroke-dasharray="6 6"/>
  <circle cx="400" cy="210" r="40" fill="#cbd5e1" opacity="0.5"/>
  <path d="M380 200C385.523 200 390 195.523 390 190C390 184.477 385.523 180 380 180C374.477 180 370 184.477 370 190C370 195.523 374.477 200 380 200Z" fill="#94a3b8"/>
  <path d="M370 230L385 210L400 225L415 205L430 230H370Z" fill="#94a3b8"/>
  <text x="400" y="300" text-anchor="middle" fill="#475569" font-family="sans-serif" font-size="15" font-weight="700">Image Could Not Be Loaded</text>
  <text x="400" y="325" text-anchor="middle" fill="#94a3b8" font-family="sans-serif" font-size="12">Please check URL or set Google Drive permission to "Anyone with link"</text>
</svg>
`);

/**
 * Extracts Google Drive File ID from various Drive URL formats.
 */
export function extractDriveFileId(url: string | undefined | null): string | null {
  if (!url || typeof url !== 'string') return null;
  const match = url.match(/(?:drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?.*id=)|lh3\.googleusercontent\.com\/d\/)([a-zA-Z0-9_-]+)/i);
  return match ? match[1] : null;
}

/**
 * Robustly parses user input for image URLs.
 * Handles:
 * - HTML snippets (e.g. Photo by <a href="...">...</a> or <img src="...">)
 * - Google Drive sharing URLs (converted to fast Google CDN lh3 endpoint)
 * - Dropbox direct download links
 * - Base64 data URLs
 * - Unsplash direct links
 */
export function cleanAndExtractImageUrl(input: string | undefined | null): string {
  if (!input || typeof input !== 'string') return '';
  let trimmed = input.trim();
  if (!trimmed) return '';

  // 1. If user pasted HTML snippet (e.g., <a href="..." or <img src="...">)
  if (trimmed.includes('<') || trimmed.includes('href=') || trimmed.includes('src=')) {
    const srcMatch = trimmed.match(/src=["']([^"']+)["']/i);
    if (srcMatch && srcMatch[1]) {
      trimmed = srcMatch[1].trim();
    } else {
      const hrefMatch = trimmed.match(/href=["']([^"']+)["']/i);
      if (hrefMatch && hrefMatch[1]) {
        trimmed = hrefMatch[1].trim();
      }
    }
  }

  // Strip leading "Photo by ..." if still present
  if (trimmed.toLowerCase().startsWith('photo by')) {
    const urlMatch = trimmed.match(/(https?:\/\/[^\s"']+)/i);
    if (urlMatch && urlMatch[1]) {
      trimmed = urlMatch[1].trim();
    }
  }

  // 2. Google Drive Links Conversion
  const driveId = extractDriveFileId(trimmed);
  if (driveId) {
    // Return high-performance Google CDN direct image link with full ultra-HD resolution (=s2560)
    return `https://lh3.googleusercontent.com/d/${driveId}=s2560`;
  }

  // 3. Dropbox Links Conversion
  if (trimmed.includes('dropbox.com')) {
    return trimmed.replace('www.dropbox.com', 'dl.dropboxusercontent.com').replace('?dl=0', '');
  }

  return trimmed;
}

export function convertGoogleDriveUrl(url: string | undefined | null): string {
  return cleanAndExtractImageUrl(url);
}

/**
 * Ensures Unsplash and external images are served in maximum crisp ultra-HD quality
 */
export function upgradeImageQuality(url: string | undefined | null): string {
  if (!url || typeof url !== 'string') return '';
  const cleaned = cleanAndExtractImageUrl(url);
  if (!cleaned) return '';
  if (cleaned.includes('images.unsplash.com')) {
    let upgraded = cleaned;
    if (upgraded.includes('w=')) {
      upgraded = upgraded.replace(/w=\d+/, 'w=2560');
    } else {
      upgraded += (upgraded.includes('?') ? '&' : '?') + 'w=2560';
    }
    if (upgraded.includes('q=')) {
      upgraded = upgraded.replace(/q=\d+/, 'q=95');
    } else {
      upgraded += '&q=95';
    }
    return upgraded;
  }
  return cleaned;
}

/**
 * Compresses an uploaded image file from user's computer into an ultra-sharp WebP/JPEG Data URL
 */
export function compressImageFile(file: File, maxWidth = 3840, maxHeight = 3840, quality = 0.95): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Selected file is not an image.'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read file.'));
    reader.onload = (event) => {
      const img = new Image();
      img.onerror = () => reject(new Error('Failed to load image element.'));
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        if (height > maxHeight) {
          width = Math.round((width * maxHeight) / height);
          height = maxHeight;
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(event.target?.result as string);
          return;
        }

        // Use high quality image smoothing
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';

        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve(dataUrl);
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Handle image loading errors by replacing broken or private image URLs with a fallback image.
 */
export function handleImageError(
  e: React.SyntheticEvent<HTMLImageElement, Event>,
  fallbackUrl: string = NEUTRAL_IMAGE_PLACEHOLDER
) {
  const target = e.currentTarget;
  if (target.src !== fallbackUrl) {
    target.onerror = null; // Prevent infinite loop
    target.src = fallbackUrl;
  }
}

export const PRESET_HERO_IMAGES = [
  {
    name: 'Community Support',
    url: ''
  },
  {
    name: 'Youth Education',
    url: ''
  },
  {
    name: 'Clean Water Borehole',
    url: ''
  },
  {
    name: 'Agriculture & Farming',
    url: ''
  },
  {
    name: 'Disaster Relief & Aid',
    url: ''
  }
];
export const DEFAULT_FALLBACK_IMAGE = NEUTRAL_IMAGE_PLACEHOLDER;
