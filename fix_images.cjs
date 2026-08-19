const fs = require('fs');
const path = require('path');

const cloudinaryUrls = [
  'https://res.cloudinary.com/zv3kqqqa/image/upload/v1785691943/TICOSO-3_1210099929_ba0sem.jpg',
  'https://res.cloudinary.com/zv3kqqqa/image/upload/v1785757509/green_ywyjg9.jpg',
  'https://res.cloudinary.com/zv3kqqqa/image/upload/v1784588684/file_000000008d5c81f496830b0b42b7e89b_rfuxz1.png',
  'https://res.cloudinary.com/zv3kqqqa/image/upload/v1785217070/IMG-20260725-WA0007__5_-removebg-preview_xoaqkr.png'
];

function processDirectory(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.ts') || fullPath.endsWith('.tsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let changed = false;

      // Special case for imageUtils.ts
      if (fullPath.endsWith('imageUtils.ts')) {
        content = content.replace(/export const DEFAULT_FALLBACK_IMAGE = 'https:\/\/res\.cloudinary\.com[^']+';/, "export const DEFAULT_FALLBACK_IMAGE = NEUTRAL_IMAGE_PLACEHOLDER;");
        changed = true;
      }
      
      // Special case for ContentContext.tsx
      if (fullPath.endsWith('ContentContext.tsx')) {
          content = content.replace(/bgImageUrl: \(!parsed\?.hero\?.bgImageUrl \|\| parsed\?.hero\?.bgImageUrl\?.includes\('photo-1488521787991-ed7bbaae773c'\)\)\s*\?\s*'https:\/\/res.cloudinary.com[^']+'\s*:\s*parsed\.hero\.bgImageUrl/, 'bgImageUrl: parsed?.hero?.bgImageUrl || ""');
          changed = true;
      }

      for (const url of cloudinaryUrls) {
        if (content.includes(url)) {
          // If it's a default parameter like `fallbackUrl: string = '...'`, maybe we should replace it with empty?
          // Actually replacing with empty string `''` works in most places where it's assigned to a variable or string literal.
          content = content.split(`'${url}'`).join(`''`);
          content = content.split(`"${url}"`).join(`""`);
          changed = true;
        }
      }
      if (changed) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log(`Updated ${fullPath}`);
      }
    }
  }
}

processDirectory('./src');
