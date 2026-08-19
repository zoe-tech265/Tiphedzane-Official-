const fs = require('fs');
let content = fs.readFileSync('src/context/AuthContext.tsx', 'utf-8');

// Remove bypassLogin
content = content.replace(/const bypassLogin = \(\) => \{[\s\S]*?\}\);/m, '');
content = content.replace(/bypassLogin,\s*/g, '');

fs.writeFileSync('src/context/AuthContext.tsx', content, 'utf-8');
console.log('Removed bypassLogin from AuthContext');
