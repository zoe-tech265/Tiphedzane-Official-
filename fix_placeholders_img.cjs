const fs = require('fs');
let content = fs.readFileSync('src/pages/Placeholders.tsx', 'utf-8');

// We just replace <img with <SafeImage, but make sure to close it properly if needed.
// Actually, SafeImage has the exact same props as img, so it's a drop-in replacement!
content = content.replace(/<img\b/g, '<SafeImage');
content = content.replace(/<\/img>/g, '</SafeImage>'); // just in case

fs.writeFileSync('src/pages/Placeholders.tsx', content, 'utf-8');
console.log('Fixed img tags in Placeholders.tsx');
