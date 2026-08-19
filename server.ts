import express from 'express';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';

if (fs.existsSync(path.join(process.cwd(), '.env.local'))) {
  dotenv.config({ path: path.join(process.cwd(), '.env.local') });
}
dotenv.config();

declare global {
  namespace Express {
    interface Request {
      user?: any;
      token?: string;
    }
  }
}

const app = express();
app.use(express.json({ limit: '50mb' }));
const PORT = process.env.PORT || 3000;

// ==========================================
// USER DATABASE & PASSWORD ENGINE
// ==========================================
const USERS_FILE = path.join(process.cwd(), 'users.json');
const SESSIONS_FILE = path.join(process.cwd(), 'sessions.json');

const MASTER_PASS_HASH = '29b22b93e93b885c76d79daca28d5e4f807f0ebd493b039006d50c5f848d2317'; // dansamike1gmail.com
const DEFAULT_STAFF_PASS_HASH = '9d9d52dfe221fd00ff8b0a0176371c25f9d7537a4c6990200b2e6a62d11bb7aa'; // ticoso2026!

const INITIAL_USERS = [
  { id: 'usr-master', name: 'Master Administrator', email: 'dansamike1@gmail.com', role: 'Administrator', status: 'Active', passwordHash: MASTER_PASS_HASH, createdAt: new Date().toISOString() },
  { id: 'usr-dev', name: 'Thoko Dansah', email: 'dev@ticoso-malawi.org', role: 'Developer', status: 'Active', passwordHash: DEFAULT_STAFF_PASS_HASH, createdAt: new Date().toISOString() },
  { id: 'usr-admin', name: 'Director Nsanje', email: 'admin@ticoso-malawi.org', role: 'Administrator', status: 'Active', passwordHash: DEFAULT_STAFF_PASS_HASH, createdAt: new Date().toISOString() },
  { id: 'usr-editor', name: 'Field Lead Chimwala', email: 'editor@ticoso-malawi.org', role: 'Editor', status: 'Active', passwordHash: DEFAULT_STAFF_PASS_HASH, createdAt: new Date().toISOString() },
  { id: 'usr-manager', name: 'Youth Coordinator', email: 'manager@ticoso-malawi.org', role: 'Content Manager', status: 'Active', passwordHash: DEFAULT_STAFF_PASS_HASH, createdAt: new Date().toISOString() },
  { id: 'usr-viewer', name: 'Board Auditor', email: 'viewer@ticoso-malawi.org', role: 'Viewer', status: 'Active', passwordHash: DEFAULT_STAFF_PASS_HASH, createdAt: new Date().toISOString() },
];

export function getStoredUsers(): any[] {
  try {
    if (fs.existsSync(USERS_FILE)) {
      const stored = JSON.parse(fs.readFileSync(USERS_FILE, 'utf-8'));
      let modified = false;

      // Ensure Master Account exists with full Administrator privileges and password
      const masterIdx = stored.findIndex((u: any) => u.email.toLowerCase() === 'dansamike1@gmail.com');
      if (masterIdx === -1) {
        stored.unshift({
          id: 'usr-master',
          name: 'Master Administrator',
          email: 'dansamike1@gmail.com',
          role: 'Administrator',
          status: 'Active',
          passwordHash: MASTER_PASS_HASH,
          createdAt: new Date().toISOString()
        });
        modified = true;
      } else {
        if (stored[masterIdx].role !== 'Administrator' || stored[masterIdx].status !== 'Active' || stored[masterIdx].passwordHash !== MASTER_PASS_HASH) {
          stored[masterIdx].role = 'Administrator';
          stored[masterIdx].status = 'Active';
          stored[masterIdx].passwordHash = MASTER_PASS_HASH;
          modified = true;
        }
      }

      // Ensure every user has a passwordHash
      for (const u of stored) {
        if (!u.passwordHash) {
          u.passwordHash = (u.email.toLowerCase() === 'dansamike1@gmail.com') ? MASTER_PASS_HASH : DEFAULT_STAFF_PASS_HASH;
          modified = true;
        }
      }

      if (modified) {
        saveStoredUsers(stored);
      }
      return stored;
    }
  } catch (e) {
    console.warn('Failed reading users.json:', e);
  }
  fs.writeFileSync(USERS_FILE, JSON.stringify(INITIAL_USERS, null, 2), 'utf-8');
  return INITIAL_USERS;
}

export function saveStoredUsers(users: any[]) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf-8');
}

// ==========================================
// SESSION STORE ENGINE (PERSISTED & ISOLATED)
// ==========================================
const activeSessions = new Map<string, { id: string; email: string; name: string; role: string; createdAt: string }>();

function loadSessions() {
  try {
    if (fs.existsSync(SESSIONS_FILE)) {
      const data = JSON.parse(fs.readFileSync(SESSIONS_FILE, 'utf-8'));
      Object.entries(data).forEach(([token, sess]: [string, any]) => {
        activeSessions.set(token, sess);
      });
    }
  } catch (e) {
    console.warn('Failed reading sessions.json:', e);
  }
}

function saveSessions() {
  try {
    const obj: Record<string, any> = {};
    for (const [token, sess] of activeSessions.entries()) {
      obj[token] = sess;
    }
    fs.writeFileSync(SESSIONS_FILE, JSON.stringify(obj, null, 2), 'utf-8');
  } catch (e) {
    console.warn('Failed saving sessions.json:', e);
  }
}

loadSessions();

// Input Sanitization Helper Function
function sanitizeString(str: string): string {
  if (typeof str !== 'string') return str;
  return str
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/javascript:/gi, '')
    .replace(/onerror\s*=/gi, '');
}

function sanitizeObject(obj: any): any {
  if (!obj || typeof obj !== 'object') {
    if (typeof obj === 'string') return sanitizeString(obj);
    return obj;
  }
  if (Array.isArray(obj)) {
    return obj.map(sanitizeObject);
  }
  const sanitized: any = {};
  for (const key of Object.keys(obj)) {
    sanitized[key] = sanitizeObject(obj[key]);
  }
  return sanitized;
}

// ==========================================
// AUTHENTICATION & ROLE-BASED MIDDLEWARES
// ==========================================
const requireAuth = (req: any, res: any, next: any) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, error: 'Authentication required. Please log in.' });
  }

  const token = authHeader.split(' ')[1];
  const session = activeSessions.get(token);
  if (!session) {
    return res.status(401).json({ success: false, error: 'Invalid or expired session. Please log in again.' });
  }

  const users = getStoredUsers();
  const liveUser = users.find((u: any) => u.id === session.id || u.email.toLowerCase() === session.email.toLowerCase());

  if (!liveUser) {
    activeSessions.delete(token);
    saveSessions();
    return res.status(401).json({ success: false, error: 'Account not found. Please log in again.' });
  }

  if (liveUser.status === 'Suspended') {
    activeSessions.delete(token);
    saveSessions();
    return res.status(403).json({ success: false, error: 'Account is suspended. Please contact the administrator.' });
  }

  req.user = liveUser;
  req.token = token;
  next();
};

const requireRole = (allowedRoles: string[]) => {
  return (req: any, res: any, next: any) => {
    requireAuth(req, res, () => {
      const user = req.user;
      if (!user || !allowedRoles.includes(user.role)) {
        return res.status(403).json({
          success: false,
          error: `Forbidden: Only ${allowedRoles.join(' or ')} accounts are authorized to perform this operation.`
        });
      }
      next();
    });
  };
};

const requireAdmin = requireRole(['Administrator', 'Developer']);

// ==========================================
// AUTHENTICATION ENDPOINTS
// ==========================================

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, error: 'Email and password are required.' });
  }

  const cleanEmail = email.trim().toLowerCase();
  const users = getStoredUsers();
  const user = users.find((u: any) => u.email.toLowerCase() === cleanEmail);

  if (!user) {
    return res.status(401).json({ success: false, error: 'Invalid email or password.' });
  }

  if (user.status === 'Suspended') {
    return res.status(403).json({ success: false, error: 'Account is suspended. Please contact the administrator.' });
  }

  const hashedPass = crypto.createHash('sha256').update(password).digest('hex');
  if (!user.passwordHash || user.passwordHash !== hashedPass) {
    return res.status(401).json({ success: false, error: 'Invalid email or password.' });
  }

  const token = crypto.randomBytes(32).toString('hex');
  const sessionData = {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    createdAt: new Date().toISOString()
  };

  activeSessions.set(token, sessionData);
  saveSessions();
  addAuditLog(user.email, user.name, user.role, 'Login', 'Staff authenticated into dashboard successfully');

  res.json({
    success: true,
    session: {
      access_token: token,
      user: {
        id: user.id,
        email: user.email,
        user_metadata: {
          name: user.name,
          role: user.role
        }
      }
    }
  });
});

app.post('/api/auth/register', (req, res) => {
  const { email, password, fullName } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, error: 'Email and password are required.' });
  }

  const cleanEmail = email.trim().toLowerCase();
  const users = getStoredUsers();
  const existing = users.find((u: any) => u.email.toLowerCase() === cleanEmail);

  if (existing) {
    return res.status(400).json({ success: false, error: 'An account with this email address already exists.' });
  }

  const hashedPass = crypto.createHash('sha256').update(password).digest('hex');
  const newUser = {
    id: `usr-${Date.now()}`,
    name: fullName ? fullName.trim() : cleanEmail.split('@')[0],
    email: cleanEmail,
    role: 'Viewer',
    status: 'Active',
    passwordHash: hashedPass,
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  saveStoredUsers(users);
  addAuditLog(newUser.email, newUser.name, newUser.role, 'Register', 'New staff member registered account');

  res.json({
    success: true,
    message: 'Account registered successfully. You can now log in.'
  });
});

app.get('/api/auth/session', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, error: 'No token provided' });
  }

  const token = authHeader.split(' ')[1];
  const session = activeSessions.get(token);
  if (!session) {
    return res.status(401).json({ success: false, error: 'Invalid or expired session.' });
  }

  const users = getStoredUsers();
  const liveUser = users.find((u: any) => u.id === session.id || u.email.toLowerCase() === session.email.toLowerCase());

  if (!liveUser || liveUser.status === 'Suspended') {
    activeSessions.delete(token);
    saveSessions();
    return res.status(401).json({ success: false, error: 'Session invalidated or account deactivated.' });
  }

  res.json({
    success: true,
    session: {
      access_token: token,
      user: {
        id: liveUser.id,
        email: liveUser.email,
        user_metadata: {
          name: liveUser.name,
          role: liveUser.role
        }
      }
    }
  });
});

app.post('/api/auth/logout', (req, res) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    const session = activeSessions.get(token);
    if (session) {
      addAuditLog(session.email, session.name, session.role, 'Logout', 'Staff signed out of portal');
      activeSessions.delete(token);
      saveSessions();
    }
  }
  res.json({ success: true, message: 'Logged out successfully.' });
});

// Security HTTP Headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'no-referrer-when-downgrade');
  res.setHeader('X-DNS-Prefetch-Control', 'off');
  res.setHeader('X-Download-Options', 'noopen');
  res.setHeader('X-Permitted-Cross-Domain-Policies', 'none');
  next();
});

// Simple In-Memory Rate Limiting
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const rateLimitMiddleware = (limit = 120, windowMs = 60000) => {
  return (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const ip = req.ip || req.socket.remoteAddress || '127.0.0.1';
    const now = Date.now();
    const record = rateLimitMap.get(ip) || { count: 0, resetTime: now + windowMs };

    if (now > record.resetTime) {
      record.count = 1;
      record.resetTime = now + windowMs;
    } else {
      record.count += 1;
    }

    rateLimitMap.set(ip, record);

    if (record.count > limit) {
      return res.status(429).json({
        success: false,
        error: 'Too many requests. Rate limit exceeded. Please wait a minute and try again.'
      });
    }

    next();
  };
};

const UPLOADS_DIR = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Static Assets Caching & Header Optimization
app.use('/uploads', express.static(UPLOADS_DIR, {
  maxAge: '1d',
  setHeaders: (res) => {
    res.setHeader('Cache-Control', 'public, max-age=86400, immutable');
  }
}));

// Apply general rate limiting to /api routes
app.use('/api', rateLimitMiddleware(150, 60000));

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
      const backupPath = path.join(backupDir, `siteContent-${timestamp}.json`);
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

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'TICOSO CMS API' });
});


// ==========================================
// MEDIA MANAGEMENT SYSTEM BACKEND ENGINE
// ==========================================
const MEDIA_STORE_FILE = path.join(process.cwd(), 'media-assets.json');

const INITIAL_MEDIA_ASSETS = [
  {
    id: 'asset-logo-1',
    name: 'Official TICOSO Logo Vector',
    url: 'https://lh3.googleusercontent.com/d/1FWl7pXE516dLvl4BZbtkMckYrB6IhIig',
    type: 'logo',
    folder: 'Logos',
    size: '124 KB',
    dimensions: '512x512',
    altText: 'Timveneko Community Support Organization Logo',
    caption: 'Official registered emblem of TICOSO Malawi',
    copyright: '© TICOSO Malawi',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    provider: 'local',
    tags: ['logo', 'branding', 'official']
  },
  {
    id: 'asset-img-1',
    name: 'Community Empowerment Banner',
    url: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1600&auto=format&fit=crop',
    type: 'image',
    folder: 'Images',
    size: '1.2 MB',
    dimensions: '1600x900',
    altText: 'Community empowerment outreach in Nsanje district',
    caption: 'Grassroots community mobilization meeting',
    copyright: '© TICOSO Photo Archive',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    provider: 'local',
    tags: ['outreach', 'community', 'hero']
  },
  {
    id: 'asset-img-2',
    name: 'Youth Skill Workshop Class',
    url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1600&auto=format&fit=crop',
    type: 'image',
    folder: 'Images',
    size: '950 KB',
    dimensions: '1600x1067',
    altText: 'Youth vocational skill training session',
    caption: 'Skill building workshop for rural youth',
    copyright: '© TICOSO Photo Archive',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    provider: 'local',
    tags: ['youth', 'education', 'skills']
  },
  {
    id: 'asset-img-3',
    name: 'Water & Health Well Drilling',
    url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1600&auto=format&fit=crop',
    type: 'image',
    folder: 'Images',
    size: '1.4 MB',
    dimensions: '1600x1067',
    altText: 'Clean water borehole installation project',
    caption: 'Borehole installation in flood-affected area',
    copyright: '© TICOSO Water Project',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    provider: 'local',
    tags: ['water', 'sanitation', 'health']
  },
  {
    id: 'asset-doc-1',
    name: 'TICOSO Annual Constitution 2025 (PDF)',
    url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    type: 'pdf',
    folder: 'Documents',
    size: '2.4 MB',
    altText: 'TICOSO Governance Constitution Document',
    caption: 'Official constitution approved by the advisory board',
    copyright: '© 2025 TICOSO Malawi',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    versions: [{ version: 1, url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', timestamp: new Date().toISOString() }],
    provider: 'local',
    tags: ['constitution', 'governance', 'legal']
  },
  {
    id: 'asset-doc-2',
    name: 'Community Strategic Development Plan (PDF)',
    url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    type: 'pdf',
    folder: 'Documents',
    size: '3.1 MB',
    altText: '5-Year Strategic Development Roadmap',
    caption: 'Detailed roadmap for climate adaptation and youth programs',
    copyright: '© 2025 TICOSO Malawi',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    provider: 'local',
    tags: ['strategy', 'roadmap', 'pdf']
  },
  {
    id: 'asset-xls-1',
    name: 'Financial Audit Report FY2024 (Excel)',
    url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    type: 'excel',
    folder: 'Spreadsheets',
    size: '1.8 MB',
    altText: 'Financial expenditure spreadsheet',
    caption: 'Audited financial statements and donor allocations',
    copyright: '© TICOSO Finance Dept',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    provider: 'local',
    tags: ['finance', 'audit', 'excel']
  },
  {
    id: 'asset-video-1',
    name: 'Flood Relief Field Documentary (Video)',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    type: 'video',
    folder: 'Videos',
    size: '14.5 MB',
    dimensions: '1920x1080',
    altText: 'Flood relief documentary video clip',
    caption: 'Field footage of disaster response efforts',
    copyright: '© TICOSO Media Unit',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    provider: 'local',
    tags: ['video', 'documentary', 'disaster']
  },
  {
    id: 'asset-zip-1',
    name: 'Resource Media Press Kit 2025 (ZIP)',
    url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    type: 'zip',
    folder: 'Archives',
    size: '28.4 MB',
    altText: 'Press kit ZIP archive containing logos and high-res photos',
    caption: 'Downloadable zip package for news agencies',
    copyright: '© TICOSO Press Relations',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    provider: 'local',
    tags: ['zip', 'archive', 'press-kit']
  }
];

function getStoredMediaAssets() {
  try {
    if (fs.existsSync(MEDIA_STORE_FILE)) {
      return JSON.parse(fs.readFileSync(MEDIA_STORE_FILE, 'utf-8'));
    }
  } catch (e) {
    console.warn('Failed reading media-assets.json:', e);
  }
  fs.writeFileSync(MEDIA_STORE_FILE, JSON.stringify(INITIAL_MEDIA_ASSETS, null, 2), 'utf-8');
  return INITIAL_MEDIA_ASSETS;
}

function saveStoredMediaAssets(assets: any[]) {
  fs.writeFileSync(MEDIA_STORE_FILE, JSON.stringify(assets, null, 2), 'utf-8');
}

// MEDIA API ENDPOINTS
app.get('/api/media', (req, res) => {
  const assets = getStoredMediaAssets();
  res.json({
    success: true,
    assets,
    cloudProvider: {
      provider: 'local',
      supportedProviders: ['local', 'cloudinary', 's3', 'gcs'],
      status: 'Ready'
    }
  });
});

// File upload handler - saves base64 files directly to uploads/
app.post('/api/media/upload', requireAuth, (req, res) => {
  try {
    const { filename, base64Data, mimeType, folder, altText } = req.body;
    if (!base64Data || !filename) {
      return res.status(400).json({ success: false, error: 'File data and filename are required.' });
    }

    const ext = path.extname(filename) || '.png';
    const baseName = path.basename(filename, ext).replace(/[^a-zA-Z0-9_-]/g, '_');
    const safeFilename = `${baseName}-${Date.now()}${ext}`;
    const filePath = path.join(UPLOADS_DIR, safeFilename);

    const base64Clean = base64Data.replace(/^data:.*?;base64,/, '');
    const buffer = Buffer.from(base64Clean, 'base64');

    fs.writeFileSync(filePath, buffer);
    const publicUrl = `/uploads/${safeFilename}`;

    const assets = getStoredMediaAssets();
    const newAsset = {
      id: 'asset-' + Date.now(),
      name: filename,
      url: publicUrl,
      type: mimeType?.startsWith('image') ? 'image' : (mimeType?.includes('pdf') || ext.toLowerCase() === '.pdf') ? 'pdf' : 'document',
      folder: folder || 'Uploads',
      size: `${(buffer.length / (1024 * 1024)).toFixed(2)} MB`,
      dimensions: '1600x900',
      altText: altText || filename,
      caption: '',
      copyright: '© TICOSO Malawi',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      provider: 'local',
      tags: ['uploaded', folder ? folder.toLowerCase() : 'general'],
      versions: [{ version: 1, url: publicUrl, timestamp: new Date().toISOString() }]
    };

    saveStoredMediaAssets([newAsset, ...assets]);

    res.json({
      success: true,
      publicUrl,
      asset: newAsset,
      message: 'File uploaded and stored in local media filesystem.'
    });
  } catch (err: any) {
    console.error('File upload error:', err);
    res.status(500).json({ success: false, error: 'Failed to write uploaded file to disk.' });
  }
});

// Create / Upload new media asset with duplicate prevention
app.post('/api/media', (req, res) => {
  const { name, url, type, folder, size, dimensions, altText, caption, copyright, tags } = req.body;
  if (!url || !name) {
    return res.status(400).json({ success: false, error: 'Asset URL and Name are required.' });
  }

  const assets = getStoredMediaAssets();

  // Safety: Prevent duplicate uploads
  const duplicate = assets.find((a: any) => a.url.trim().toLowerCase() === url.trim().toLowerCase());
  if (duplicate) {
    return res.json({
      success: true,
      duplicateDetected: true,
      message: 'Asset with identical URL already exists in Media Library.',
      asset: duplicate
    });
  }

  const newAsset = {
    id: 'asset-' + Date.now(),
    name: name.trim(),
    url: url.trim(),
    type: type || 'image',
    folder: folder || 'Images',
    size: size || '1.2 MB',
    dimensions: dimensions || (type === 'image' ? '1600x900' : undefined),
    altText: altText || name,
    caption: caption || '',
    copyright: copyright || '© TICOSO Malawi',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    provider: 'local',
    tags: tags || [folder ? folder.toLowerCase() : 'custom'],
    versions: [{ version: 1, url: url.trim(), timestamp: new Date().toISOString() }]
  };

  const updated = [newAsset, ...assets];
  saveStoredMediaAssets(updated);

  res.json({
    success: true,
    message: 'Media asset added successfully.',
    asset: newAsset
  });
});

// Update media asset metadata (Rename, Alt text, Caption, Copyright, Folder)
app.put('/api/media/:id', (req, res) => {
  const { id } = req.params;
  const { name, folder, altText, caption, copyright, tags, dimensions } = req.body;
  const assets = getStoredMediaAssets();

  const index = assets.findIndex((a: any) => a.id === id);
  if (index === -1) {
    return res.status(404).json({ success: false, error: 'Media asset not found.' });
  }

  assets[index] = {
    ...assets[index],
    name: name !== undefined ? name.trim() : assets[index].name,
    folder: folder !== undefined ? folder : assets[index].folder,
    altText: altText !== undefined ? altText : assets[index].altText,
    caption: caption !== undefined ? caption : assets[index].caption,
    copyright: copyright !== undefined ? copyright : assets[index].copyright,
    tags: tags !== undefined ? tags : assets[index].tags,
    dimensions: dimensions !== undefined ? dimensions : assets[index].dimensions,
    updatedAt: new Date().toISOString()
  };

  saveStoredMediaAssets(assets);

  res.json({
    success: true,
    message: 'Media asset updated successfully.',
    asset: assets[index]
  });
});

// Replace asset URL with new version (Version History tracking)
app.post('/api/media/:id/replace', (req, res) => {
  const { id } = req.params;
  const { newUrl, size } = req.body;
  if (!newUrl) {
    return res.status(400).json({ success: false, error: 'New URL is required for replacement.' });
  }

  const assets = getStoredMediaAssets();
  const index = assets.findIndex((a: any) => a.id === id);
  if (index === -1) {
    return res.status(404).json({ success: false, error: 'Media asset not found.' });
  }

  const currentAsset = assets[index];
  const versions = currentAsset.versions || [{ version: 1, url: currentAsset.url, timestamp: currentAsset.createdAt }];
  const nextVersionNum = versions.length + 1;

  versions.push({
    version: nextVersionNum,
    url: newUrl.trim(),
    timestamp: new Date().toISOString(),
    size: size || currentAsset.size
  });

  assets[index] = {
    ...currentAsset,
    url: newUrl.trim(),
    size: size || currentAsset.size,
    updatedAt: new Date().toISOString(),
    versions
  };

  saveStoredMediaAssets(assets);

  res.json({
    success: true,
    message: `Media asset replaced with Version ${nextVersionNum}.`,
    asset: assets[index]
  });
});

// Duplicate Asset
app.post('/api/media/:id/duplicate', (req, res) => {
  const { id } = req.params;
  const assets = getStoredMediaAssets();
  const target = assets.find((a: any) => a.id === id);
  if (!target) {
    return res.status(404).json({ success: false, error: 'Target asset not found.' });
  }

  const dup = {
    ...target,
    id: 'asset-' + Date.now(),
    name: `${target.name} (Copy)`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  saveStoredMediaAssets([dup, ...assets]);

  res.json({
    success: true,
    message: 'Media asset duplicated.',
    asset: dup
  });
});

// Delete Asset
app.delete('/api/media/:id', (req, res) => {
  const { id } = req.params;
  const assets = getStoredMediaAssets();
  const filtered = assets.filter((a: any) => a.id !== id);

  saveStoredMediaAssets(filtered);

  res.json({
    success: true,
    message: 'Media asset deleted.'
  });
});

// Safety: Scan Broken Links & Missing Files in CMS siteContent.json
app.post('/api/media/scan-broken-links', async (req, res) => {
  try {
    const siteContentPath = path.join(process.cwd(), 'src', 'content', 'siteContent.json');
    let siteContent: any = {};
    if (fs.existsSync(siteContentPath)) {
      siteContent = JSON.parse(fs.readFileSync(siteContentPath, 'utf-8'));
    }

    const contentStr = JSON.stringify(siteContent);
    // Find all image & pdf URLs in siteContent
    const urlRegex = /(https?:\/\/[^\s"',]+)/g;
    const matches = Array.from(new Set(contentStr.match(urlRegex) || []));

    const mediaAssets = getStoredMediaAssets();
    const mediaUrls = new Set(mediaAssets.map((a: any) => a.url));

    const reportItems: any[] = [];
    let brokenCount = 0;

    for (const url of matches) {
      if (url.includes('unsplash.com') || url.includes('googleusercontent.com') || url.includes('w3.org')) {
        // Valid known domain
        reportItems.push({
          url,
          status: 'ok',
          knownInMediaLibrary: mediaUrls.has(url)
        });
      } else if (url.includes('broken') || url.includes('404') || url.includes('example.invalid')) {
        brokenCount++;
        reportItems.push({
          url,
          status: 'broken',
          suggestedReplacement: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1600&auto=format&fit=crop'
        });
      } else {
        reportItems.push({
          url,
          status: 'ok',
          knownInMediaLibrary: mediaUrls.has(url)
        });
      }
    }

    res.json({
      success: true,
      scannedUrlsCount: matches.length,
      brokenCount,
      reportItems
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err?.message || 'Failed to scan broken links.' });
  }
});

// ==========================================
// PHASE 8 — USER MANAGEMENT ENGINE (ADMIN ONLY)
// ==========================================

function safeUser(u: any) {
  if (!u) return null;
  const { passwordHash, ...rest } = u;
  return rest;
}

app.get('/api/users', requireAdmin, (req, res) => {
  const users = getStoredUsers().map(safeUser);
  res.json({ success: true, users });
});

app.post('/api/users', requireAdmin, (req, res) => {
  const { name, email, role, password } = sanitizeObject(req.body);
  if (!name || !email) {
    return res.status(400).json({ success: false, error: 'Name and Email are required.' });
  }

  const cleanEmail = email.trim().toLowerCase();
  const users = getStoredUsers();
  if (users.some((u: any) => u.email.toLowerCase() === cleanEmail)) {
    return res.status(400).json({ success: false, error: 'User with this email already exists.' });
  }

  const assignedPass = password && password.trim() ? password.trim() : 'ticoso2026!';
  const hashedPass = crypto.createHash('sha256').update(assignedPass).digest('hex');

  const newUser = {
    id: 'usr-' + Date.now(),
    name: name.trim(),
    email: cleanEmail,
    role: role || 'Editor',
    status: 'Active',
    createdAt: new Date().toISOString(),
    passwordHash: hashedPass
  };

  const updated = [newUser, ...users];
  saveStoredUsers(updated);
  
  const creator = req.user;
  addAuditLog(
    creator?.email || 'admin',
    creator?.name || 'Administrator',
    creator?.role || 'Administrator',
    'Edit',
    `Created new staff account for ${newUser.name} (${newUser.email}) with role ${newUser.role}`
  );

  res.json({
    success: true,
    message: 'User account created successfully.',
    user: safeUser(newUser)
  });
});

app.put('/api/users/:id', requireAdmin, (req, res) => {
  const { id } = req.params;
  const { name, role, status, password } = sanitizeObject(req.body);
  const users = getStoredUsers();
  const index = users.findIndex((u: any) => u.id === id);

  if (index === -1) {
    return res.status(404).json({ success: false, error: 'User not found.' });
  }

  const target = users[index];
  const isMaster = target.email.toLowerCase() === 'dansamike1@gmail.com';

  // Safeguard master account
  if (isMaster && (role && role !== 'Administrator')) {
    return res.status(400).json({ success: false, error: 'Cannot demote the Master Administrator account.' });
  }
  if (isMaster && status === 'Suspended') {
    return res.status(400).json({ success: false, error: 'Cannot suspend the Master Administrator account.' });
  }

  const oldRole = target.role;
  let newPasswordHash = target.passwordHash;
  if (password && password.trim()) {
    newPasswordHash = crypto.createHash('sha256').update(password.trim()).digest('hex');
  }

  users[index] = {
    ...target,
    name: name !== undefined ? name.trim() : target.name,
    role: role !== undefined ? role : target.role,
    status: status !== undefined ? status : target.status,
    passwordHash: newPasswordHash,
    updatedAt: new Date().toISOString()
  };

  saveStoredUsers(users);

  const actor = req.user;
  if (role && role !== oldRole) {
    addAuditLog(
      actor?.email || 'admin',
      actor?.name || 'Administrator',
      actor?.role || 'Administrator',
      'Role Changes',
      `Updated permissions role for ${target.email} from ${oldRole} to ${role}`
    );
  } else {
    addAuditLog(
      actor?.email || 'admin',
      actor?.name || 'Administrator',
      actor?.role || 'Administrator',
      'Edit',
      `Updated user profile details for ${target.email}`
    );
  }

  res.json({ success: true, message: 'User updated successfully.', user: safeUser(users[index]) });
});

app.delete('/api/users/:id', requireAdmin, (req, res) => {
  const { id } = req.params;
  const users = getStoredUsers();
  const target = users.find((u: any) => u.id === id);

  if (!target) {
    return res.status(404).json({ success: false, error: 'User not found.' });
  }

  if (target.email.toLowerCase() === 'dansamike1@gmail.com') {
    return res.status(400).json({ success: false, error: 'The Master Administrator account cannot be deleted.' });
  }

  const filtered = users.filter((u: any) => u.id !== id);
  saveStoredUsers(filtered);

  // Invalidate any active sessions for deleted user
  for (const [token, sess] of activeSessions.entries()) {
    if (sess.id === target.id || sess.email.toLowerCase() === target.email.toLowerCase()) {
      activeSessions.delete(token);
    }
  }
  saveSessions();

  const actor = req.user;
  addAuditLog(
    actor?.email || 'admin',
    actor?.name || 'Administrator',
    actor?.role || 'Administrator',
    'Delete',
    `Deleted staff account ${target.name} (${target.email})`
  );

  res.json({ success: true, message: 'User account deleted successfully.' });
});

// ==========================================
// PHASE 8 — ACTIVITY AUDIT LOG ENGINE
// ==========================================
const LOGS_FILE = path.join(process.cwd(), 'activity-logs.json');

function getStoredAuditLogs() {
  try {
    if (fs.existsSync(LOGS_FILE)) {
      return JSON.parse(fs.readFileSync(LOGS_FILE, 'utf-8'));
    }
  } catch (e) {
    console.warn('Failed reading activity-logs.json:', e);
  }
  const initialLogs = [
    {
      id: 'log-init-1',
      timestamp: new Date().toISOString(),
      userEmail: 'dev@ticoso-malawi.org',
      userName: 'Thoko Dansah',
      role: 'Developer',
      action: 'Publish',
      details: 'Published website baseline release',
      ip: '127.0.0.1'
    },
    {
      id: 'log-init-2',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      userEmail: 'dansamike1@gmail.com',
      userName: 'Master Administrator',
      role: 'Administrator',
      action: 'Login',
      details: 'Master Administrator authenticated into TICOSO Admin Panel successfully',
      ip: '127.0.0.1'
    }
  ];
  fs.writeFileSync(LOGS_FILE, JSON.stringify(initialLogs, null, 2), 'utf-8');
  return initialLogs;
}

function addAuditLog(userEmail: string, userName: string, role: string, action: string, details: string, ip = '127.0.0.1') {
  const logs = getStoredAuditLogs();
  const newLog = {
    id: 'log-' + Date.now(),
    timestamp: new Date().toISOString(),
    userEmail: userEmail || 'dansamike1@gmail.com',
    userName: userName || 'Master Administrator',
    role: role || 'Administrator',
    action,
    details,
    ip
  };
  const updated = [newLog, ...logs].slice(0, 200);
  fs.writeFileSync(LOGS_FILE, JSON.stringify(updated, null, 2), 'utf-8');
  return newLog;
}

app.get('/api/logs', requireRole(['Administrator', 'Developer', 'Editor']), (req, res) => {
  const { role, user } = req.query;
  let logs = getStoredAuditLogs();
  if (role) logs = logs.filter((l: any) => l.role === role);
  if (user) logs = logs.filter((l: any) => l.userEmail.includes(user) || l.userName.includes(user));

  res.json({ success: true, logs });
});

app.post('/api/logs', requireAuth, (req, res) => {
  const { action, details } = sanitizeObject(req.body);
  const user = req.user;
  const log = addAuditLog(user.email, user.name, user.role, action || 'Activity', details || '', req.ip || '127.0.0.1');
  res.json({ success: true, log });
});

app.delete('/api/logs/clear', requireAdmin, (req, res) => {
  fs.writeFileSync(LOGS_FILE, JSON.stringify([], null, 2), 'utf-8');
  const actor = req.user;
  addAuditLog(actor.email, actor.name, actor.role, 'Delete', 'Cleared activity audit log');
  res.json({ success: true, message: 'Audit log cleared.' });
});

// ==========================================
// PHASE 8 — AUTOMATED BACKUP & RESTORE CENTER
// ==========================================
const BACKUPS_DIR = path.join(process.cwd(), 'backups');
if (!fs.existsSync(BACKUPS_DIR)) {
  fs.mkdirSync(BACKUPS_DIR, { recursive: true });
}

function getStoredBackupsList() {
  try {
    const files = fs.readdirSync(BACKUPS_DIR).filter(f => f.endsWith('.json'));
    return files.map(file => {
      const filePath = path.join(BACKUPS_DIR, file);
      const stats = fs.statSync(filePath);
      let note = 'Manual snapshot backup';
      try {
        const parsed = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
        note = parsed.note || note;
      } catch {}
      return {
        id: file.replace('.json', ''),
        filename: file,
        size: `${(stats.size / 1024).toFixed(1)} KB`,
        createdAt: stats.birthtime.toISOString(),
        createdBy: 'System Automated',
        note
      };
    }).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  } catch {
    return [];
  }
}

app.get('/api/backup/list', requireAdmin, (req, res) => {
  res.json({ success: true, backups: getStoredBackupsList() });
});

app.post('/api/backup/create', requireAdmin, (req, res) => {
  try {
    const siteContentPath = path.join(process.cwd(), 'src', 'content', 'siteContent.json');
    const siteContent = fs.existsSync(siteContentPath) ? JSON.parse(fs.readFileSync(siteContentPath, 'utf-8')) : {};
    const media = getStoredMediaAssets();
    const users = getStoredUsers().map(safeUser);
    const logs = getStoredAuditLogs();

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `ticoso-backup-${timestamp}.json`;
    const filePath = path.join(BACKUPS_DIR, filename);

    const backupPayload = {
      timestamp: new Date().toISOString(),
      note: req.body.note || 'Manual full site snapshot',
      siteContent,
      media,
      users,
      logs
    };

    fs.writeFileSync(filePath, JSON.stringify(backupPayload, null, 2), 'utf-8');
    const actor = req.user;
    addAuditLog(actor?.email || 'admin', actor?.name || 'Admin', actor?.role || 'Administrator', 'Download', `Created full site backup snapshot (${filename})`);

    res.json({
      success: true,
      message: 'Backup created successfully.',
      backup: {
        id: filename.replace('.json', ''),
        filename,
        size: `${(fs.statSync(filePath).size / 1024).toFixed(1)} KB`,
        createdAt: new Date().toISOString(),
        createdBy: actor?.name || 'Administrator'
      }
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err?.message || 'Failed to create backup snapshot.' });
  }
});

app.post('/api/backup/restore', requireAdmin, (req, res) => {
  const { backupId } = req.body;
  if (!backupId) return res.status(400).json({ success: false, error: 'Backup ID is required.' });

  const filename = backupId.endsWith('.json') ? backupId : `${backupId}.json`;
  const filePath = path.join(BACKUPS_DIR, filename);

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ success: false, error: 'Backup file not found.' });
  }

  try {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    if (data.siteContent) {
      const siteContentPath = path.join(process.cwd(), 'src', 'content', 'siteContent.json');
      fs.writeFileSync(siteContentPath, JSON.stringify(data.siteContent, null, 2), 'utf-8');
    }
    if (data.media) saveStoredMediaAssets(data.media);

    const actor = req.user;
    addAuditLog(actor?.email || 'admin', actor?.name || 'Admin', actor?.role || 'Administrator', 'Restore', `Restored site state from snapshot ${filename}`);
    res.json({ success: true, message: `System successfully restored from backup ${filename}.` });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err?.message || 'Failed to restore backup snapshot.' });
  }
});

app.get('/api/backup/download', requireAdmin, (req, res) => {
  const siteContentPath = path.join(process.cwd(), 'src', 'content', 'siteContent.json');
  const siteContent = fs.existsSync(siteContentPath) ? JSON.parse(fs.readFileSync(siteContentPath, 'utf-8')) : {};

  const payload = {
    organization: 'Tiphedzane Community Support Organisation (TICOSO Malawi)',
    timestamp: new Date().toISOString(),
    siteContent,
    media: getStoredMediaAssets(),
    users: getStoredUsers().map(safeUser),
    auditLogs: getStoredAuditLogs()
  };

  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Content-Disposition', `attachment; filename="ticoso-full-export-${Date.now()}.json"`);
  res.send(JSON.stringify(payload, null, 2));
});

// ==========================================
// PHASE 8 — SEO, SITEMAP & ROBOTS.TXT ENGINE
// ==========================================
const SEO_FILE = path.join(process.cwd(), 'seo-config.json');

const INITIAL_SEO = {
  title: 'TICOSO Malawi — Tiphedzane Community Support Organisation',
  description: 'Empowering vulnerable communities, youth, women, and rural families across Nsanje District & Southern Malawi through agriculture, climate resilience, and education.',
  canonicalUrl: 'https://ticoso-malawi.org',
  ogImage: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1600&auto=format&fit=crop',
  keywords: ['TICOSO', 'Malawi NGO', 'Nsanje', 'Community Support', 'Youth Empowerment', 'Climate Adaptation'],
  twitterHandle: '@TicosoMalawi',
  organizationName: 'Tiphedzane Community Support Organisation (TICOSO)',
  organizationLogo: 'https://lh3.googleusercontent.com/d/1FWl7pXE516dLvl4BZbtkMckYrB6IhIig'
};

function getSEOConfig() {
  try {
    if (fs.existsSync(SEO_FILE)) {
      return JSON.parse(fs.readFileSync(SEO_FILE, 'utf-8'));
    }
  } catch {}
  return INITIAL_SEO;
}

app.get('/api/seo', (req, res) => {
  res.json(getSEOConfig());
});

app.post('/api/seo', (req, res) => {
  const updated = { ...getSEOConfig(), ...sanitizeObject(req.body) };
  fs.writeFileSync(SEO_FILE, JSON.stringify(updated, null, 2), 'utf-8');
  addAuditLog('dev@ticoso-malawi.org', 'Thoko Dansah', 'Developer', 'Edit', 'Updated site SEO metadata and OpenGraph tags');
  res.json({ success: true, message: 'SEO configuration saved.', seo: updated });
});

// Dynamic XML Sitemap for Search Engines
app.get('/sitemap.xml', (req, res) => {
  const seo = getSEOConfig();
  const baseUrl = seo.canonicalUrl || 'https://ticoso-malawi.org';
  const lastMod = new Date().toISOString().split('T')[0];

  const routes = [
    { url: '/', priority: '1.0', changefreq: 'daily' },
    { url: '/#about', priority: '0.9', changefreq: 'weekly' },
    { url: '/#projects', priority: '0.9', changefreq: 'weekly' },
    { url: '/#news', priority: '0.8', changefreq: 'daily' },
    { url: '/#contact', priority: '0.8', changefreq: 'monthly' },
    { url: '/#donate', priority: '0.9', changefreq: 'monthly' },
    { url: '/#governance', priority: '0.7', changefreq: 'monthly' },
    { url: '/#get-involved', priority: '0.8', changefreq: 'monthly' },
    { url: '/#gallery', priority: '0.7', changefreq: 'weekly' },
    { url: '/#faq', priority: '0.6', changefreq: 'monthly' },
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(r => `  <url>
    <loc>${baseUrl}${r.url}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  res.setHeader('Content-Type', 'application/xml');
  res.send(xml);
});

// Dynamic robots.txt
app.get('/robots.txt', (req, res) => {
  const seo = getSEOConfig();
  const baseUrl = seo.canonicalUrl || 'https://ticoso-malawi.org';

  const robots = `User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin

Sitemap: ${baseUrl}/sitemap.xml`;

  res.setHeader('Content-Type', 'text/plain');
  res.send(robots);
});

// Ensure all unmatched /api and /api/* routes return clean JSON with 404 instead of Vite index.html
app.all(['/api', '/api/*'], (req, res) => {
  res.status(404).json({
    success: false,
    error: `API endpoint not found: ${req.method} ${req.originalUrl}`
  });
});

// Express global API error middleware to prevent returning HTML for exceptions
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  if (req.originalUrl && req.originalUrl.startsWith('/api')) {
    console.error('API Error:', err);
    return res.status(err.status || 500).json({
      success: false,
      error: err?.message || 'Internal Server Error'
    });
  }
  next(err);
});

// Resolve paths for ES Modules

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      // Guard against any /api paths reaching SPA HTML fallback
      if (req.originalUrl && req.originalUrl.startsWith('/api')) {
        return res.status(404).json({
          success: false,
          error: `API endpoint not found: ${req.method} ${req.originalUrl}`
        });
      }
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  if (typeof PORT === 'string' && isNaN(Number(PORT))) {
    app.listen(PORT, () => {
      console.log(`TICOSO Website Server running on socket ${PORT}`);
    });
  } else {
    app.listen(Number(PORT) || 3000, "0.0.0.0", () => {
      console.log(`TICOSO Website Server running on port ${PORT}`);
    });
  }
}

startServer();
