const fs = require('fs');

let content = fs.readFileSync('src/context/ContentContext.tsx', 'utf-8');

// Replace the localStorage save effect
content = content.replace(/localStorage\.setItem\(STORAGE_KEY, JSON\.stringify\(content\)\);/g, '// Backend API handles saving content now');

fs.writeFileSync('src/context/ContentContext.tsx', content, 'utf-8');
console.log('Removed localStorage save from ContentContext.tsx');
