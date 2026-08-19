const fs = require('fs');
let admin = fs.readFileSync('src/components/AdminPanelModal.tsx', 'utf-8');
admin = admin.replace(/setSaveStatus\('error'\)/g, "setSaveStatus('unsaved')");
fs.writeFileSync('src/components/AdminPanelModal.tsx', admin, 'utf-8');
console.log('Fixed AutoSaveStatus in AdminPanelModal');
