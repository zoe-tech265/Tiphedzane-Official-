const fs = require('fs');
let content = fs.readFileSync('src/components/Auth/AuthModal.tsx', 'utf-8');

// Replace onClose() inside res.success with nothing, because the parent unmounts it
content = content.replace(/if \(showToast\) showToast\('Signed in successfully via Auth!'\);\s*onClose\(\);/g, "if (showToast) showToast('Signed in successfully via Auth!');");

fs.writeFileSync('src/components/Auth/AuthModal.tsx', content, 'utf-8');
console.log('Fixed AuthModal onClose logic');
