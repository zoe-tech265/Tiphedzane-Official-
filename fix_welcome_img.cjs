const fs = require('fs');
let content = fs.readFileSync('src/components/WelcomeScreen.tsx', 'utf-8');

if (!content.includes('SafeImage')) {
  content = content.replace(/import \{.*?\} from 'lucide-react';/, "import * as Icons from 'lucide-react';\nimport { SafeImage } from './GlobalComponents';");
}
content = content.replace(/<img\b/g, '<SafeImage');
content = content.replace(/<\/img>/g, '</SafeImage>');

fs.writeFileSync('src/components/WelcomeScreen.tsx', content, 'utf-8');
console.log('Fixed img tags in WelcomeScreen.tsx');
