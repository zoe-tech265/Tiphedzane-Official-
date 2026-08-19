const fs = require('fs');

let server = fs.readFileSync('server.ts', 'utf-8');

const contentEndpoints = `
const requireAuth = (req: any, res: any, next: any) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ success: false, error: 'Unauthorized' });
  const token = authHeader.split(' ')[1];
  const user = activeSessions.get(token);
  if (!user) return res.status(401).json({ success: false, error: 'Invalid token' });
  req.user = user;
  next();
};

const SITE_CONTENT_FILE = path.join(process.cwd(), 'src', 'content', 'siteContent.json');

app.get('/api/content', (req, res) => {
  try {
    if (fs.existsSync(SITE_CONTENT_FILE)) {
      const content = JSON.parse(fs.readFileSync(SITE_CONTENT_FILE, 'utf-8'));
      res.json({ success: true, content });
    } else {
      res.status(404).json({ success: false, error: 'Content not found' });
    }
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to read content' });
  }
});

app.post('/api/content', requireAuth, (req, res) => {
  try {
    const newContent = req.body;
    
    // Backup existing content
    if (fs.existsSync(SITE_CONTENT_FILE)) {
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const backupDir = path.join(process.cwd(), 'backups');
      if (!fs.existsSync(backupDir)) {
        fs.mkdirSync(backupDir, { recursive: true });
      }
      const backupPath = path.join(backupDir, \`siteContent-\${timestamp}.json\`);
      fs.copyFileSync(SITE_CONTENT_FILE, backupPath);
    }
    
    // Save new content
    fs.writeFileSync(SITE_CONTENT_FILE, JSON.stringify(newContent, null, 2), 'utf-8');
    res.json({ success: true, message: 'Content saved successfully' });
  } catch (err) {
    console.error('Save content error:', err);
    res.status(500).json({ success: false, error: 'Failed to save content' });
  }
});
`;

server = server.replace(/\/\/ Health check endpoint/, contentEndpoints + '\n// Health check endpoint');
fs.writeFileSync('server.ts', server, 'utf-8');
console.log('Patched server.ts with content endpoints.');
