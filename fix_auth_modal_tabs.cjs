const fs = require('fs');
let content = fs.readFileSync('src/components/Auth/AuthModal.tsx', 'utf-8');

const regex = /\{\/\* Mode Selector Tabs \(Login vs Register\) \*\/\}[\s\S]*?\{\/\* Global Error Banner \*\/\}/m;
content = content.replace(regex, '{/* Global Error Banner */}');
fs.writeFileSync('src/components/Auth/AuthModal.tsx', content, 'utf-8');
console.log('Removed mode selector tabs');
