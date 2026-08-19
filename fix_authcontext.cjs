const fs = require('fs');

let authContext = fs.readFileSync('src/context/AuthContext.tsx', 'utf-8');

// Replace the entire login block up to /**
authContext = authContext.replace(/const login = async.*?=> \{[\s\S]*?\/\*\*/, `
  const login = async (email: string, pass: string, rememberMe = true): Promise<{ success: boolean; error?: string }> => {
    setAuthError(null);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: pass })
      });
      const data = await res.json();
      
      if (data.success && data.session) {
        setBackendUser(data.session.user);
        setSession(data.session);
        localStorage.setItem('auth_token', data.session.access_token);
        await fetchOrConstructProfile(data.session.user);
        return { success: true };
      }
      return { success: false, error: data.error || 'Login failed' };
    } catch (err: any) {
      const msg = err?.message || 'Unexpected login error.';
      setAuthError(msg);
      return { success: false, error: msg };
    }
  };

  /**`);

// Replace the entire signUp block up to /**
authContext = authContext.replace(/const signUp = async.*?=> \{[\s\S]*?\/\*\*/, `
  const signUp = async (email: string, pass: string, fullName?: string): Promise<{ success: boolean; message?: string; error?: string }> => {
    setAuthError(null);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: pass, fullName })
      });
      const data = await res.json();
      
      if (data.success) {
        return { success: true, message: data.message };
      }
      return { success: false, error: data.error || 'Registration failed' };
    } catch (err: any) {
      const msg = err?.message || 'Unexpected registration error.';
      setAuthError(msg);
      return { success: false, error: msg };
    }
  };

  /**`);


fs.writeFileSync('src/context/AuthContext.tsx', authContext, 'utf-8');
console.log('Fixed AuthContext.tsx');
