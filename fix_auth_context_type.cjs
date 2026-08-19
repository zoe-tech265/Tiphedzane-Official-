const fs = require('fs');
let content = fs.readFileSync('src/context/AuthContext.tsx', 'utf-8');
content = content.replace(/bypassLogin: \(\) => void;\s*/g, '');
fs.writeFileSync('src/context/AuthContext.tsx', content, 'utf-8');
console.log('Fixed AuthContextType');
