const fs = require('fs');
let server = fs.readFileSync('server.ts', 'utf-8');
server = server.replace(/res\.json\(\{ status: 'ok', organization: 'Tiphedzane Community Support Organisation \(TICOSO\)' \}\);/, "res.json({ status: 'ok', service: 'TICOSO CMS API' });");
fs.writeFileSync('server.ts', server, 'utf-8');
console.log('Fixed health endpoint');
