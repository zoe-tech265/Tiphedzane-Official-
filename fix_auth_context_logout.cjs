const fs = require('fs');
let content = fs.readFileSync('src/context/AuthContext.tsx', 'utf-8');

const logoutRegex = /const logout = async \(\): Promise<void> => \{[\s\S]*?setUserProfile\(null\);\s*\};/m;
const newLogout = `const logout = async (): Promise<void> => {
    try {
      const token = localStorage.getItem('auth_token');
      if (token) {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: { 'Authorization': \`Bearer \${token}\` }
        });
      }
    } catch (err) {
      console.warn('[Backend Auth] Logout warning:', err);
    }
    localStorage.removeItem('auth_token');
    setSession(null);
    setBackendUser(null);
    setUserProfile(null);
  };`;
content = content.replace(logoutRegex, newLogout);

fs.writeFileSync('src/context/AuthContext.tsx', content, 'utf-8');
console.log('Fixed logout in AuthContext');
