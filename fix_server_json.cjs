const fs = require('fs');

let server = fs.readFileSync('server.ts', 'utf-8');

// Remove the existing app.use(express.json({ limit: '50mb' }));
server = server.replace(/app\.use\(express\.json\(\{ limit: '50mb' \}\)\);/g, '');

// Insert it right after const app = express();
server = server.replace(/const app = express\(\);/, "const app = express();\napp.use(express.json({ limit: '50mb' }));");

fs.writeFileSync('server.ts', server, 'utf-8');
console.log('Fixed server.ts express.json middleware order');
