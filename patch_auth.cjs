const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

let serverFile = fs.readFileSync('server.ts', 'utf-8');

const authEndpoints = `
// ==========================================
// LOCAL AUTHENTICATION ENDPOINTS (NO SUPABASE)
// ==========================================

const activeSessions = new Map<string, any>();

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ success: false, error: 'Email and password required' });

  const users = getStoredUsers();
  const user = users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());

  if (!user) {
    return res.status(401).json({ success: false, error: 'Invalid email or password' });
  }

  // Simple password check (in a real app, hash the password)
  const hashedPass = crypto.createHash('sha256').update(password).digest('hex');
  if (user.passwordHash && user.passwordHash !== hashedPass) {
    return res.status(401).json({ success: false, error: 'Invalid email or password' });
  }

  const token = crypto.randomBytes(32).toString('hex');
  activeSessions.set(token, user);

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
  if (!email || !password) return res.status(400).json({ success: false, error: 'Email and password required' });

  const users = getStoredUsers();
  if (users.some((u: any) => u.email.toLowerCase() === email.toLowerCase())) {
    return res.status(400).json({ success: false, error: 'User with this email already exists.' });
  }

  const hashedPass = crypto.createHash('sha256').update(password).digest('hex');
  const newUser = {
    id: 'usr-' + Date.now(),
    name: fullName || email.split('@')[0],
    email,
    role: 'Administrator',
    status: 'Active',
    createdAt: new Date().toISOString(),
    passwordHash: hashedPass
  };

  const updated = [newUser, ...users];
  saveStoredUsers(updated);
  
  res.json({
    success: true,
    message: 'Account created successfully!'
  });
});

app.get('/api/auth/session', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ success: false, error: 'No token provided' });
  
  const token = authHeader.split(' ')[1];
  const user = activeSessions.get(token);
  if (!user) return res.status(401).json({ success: false, error: 'Invalid token' });
  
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

app.post('/api/auth/logout', (req, res) => {
  const authHeader = req.headers.authorization;
  if (authHeader) {
    const token = authHeader.split(' ')[1];
    activeSessions.delete(token);
  }
  res.json({ success: true });
});

`;

serverFile = serverFile.replace('// Security HTTP Headers', authEndpoints + '\n// Security HTTP Headers');
fs.writeFileSync('server.ts', serverFile, 'utf-8');
console.log('Patched server.ts with auth endpoints.');
