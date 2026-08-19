const fs = require('fs');

let authContext = fs.readFileSync('src/context/AuthContext.tsx', 'utf-8');

// Replace login method
authContext = authContext.replace(/const login = async.*?=> \{[\s\S]*?\};/s, `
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
`);

// Replace signUp method
authContext = authContext.replace(/const signUp = async.*?=> \{[\s\S]*?\};/s, `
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
`);

// Replace initAuth in useEffect
authContext = authContext.replace(/const initAuth = async \(\) => \{[\s\S]*?if \(mounted\) \{[\s\S]*?setIsLoading\(false\);[\s\S]*?\}[\s\S]*?\};/, `
    const initAuth = async () => {
      setIsLoading(true);
      const token = localStorage.getItem('auth_token');
      if (token) {
        try {
          const res = await fetch('/api/auth/session', {
            headers: { 'Authorization': \`Bearer \${token}\` }
          });
          const data = await res.json();
          if (data.success && data.session) {
            if (mounted) {
              setSession(data.session);
              setBackendUser(data.session.user);
              await fetchOrConstructProfile(data.session.user);
            }
          } else {
            localStorage.removeItem('auth_token');
          }
        } catch (err: any) {
          console.warn('[Backend Auth] Init exception:', err);
        }
      }
      if (mounted) {
        setIsLoading(false);
      }
    };
`);

authContext = authContext.replace(/if \(client\) \{[\s\S]*?const \{ data: \{ subscription \} \} = client\.auth\.onAuthStateChange[\s\S]*?subscription\.unsubscribe\(\);[\s\S]*?\}[\s\S]*?\}/s, `
    // Mock subscription for auth changes since it's standard REST now
    return () => {
      mounted = false;
    };
`);

authContext = authContext.replace(/const fetchOrConstructProfile = async.*?=> \{[\s\S]*?let inferredRole: UserRole.*?inferredRole = 'Administrator';[\s\S]*?\}\s*if \(client\) \{[\s\S]*?\} catch \(e\) \{[\s\S]*?\}[\s\S]*?\}[\s\S]*?\/\/ Default synthesized profile[\s\S]*?setUserProfile\(.*?\}\);[\s\S]*?\};/s, `
  const fetchOrConstructProfile = async (sUser: User) => {
    const email = sUser.email || 'user@ticoso-malawi.org';
    const metadataRole = sUser.user_metadata?.role as UserRole | undefined;
    const metadataName = sUser.user_metadata?.name || sUser.user_metadata?.full_name || email.split('@')[0];
    let inferredRole: UserRole = metadataRole || 'Editor';

    if (email.toLowerCase().includes('dev') || email.toLowerCase().includes('thokodansah')) {
      inferredRole = 'Developer';
    } else if (email.toLowerCase().includes('admin')) {
      inferredRole = 'Administrator';
    }

    try {
      const res = await fetch('/api/users');
      const data = await res.json();
      if (data.success) {
        const existingProfile = data.users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());
        if (existingProfile) {
          setUserProfile({
            id: existingProfile.id,
            email: existingProfile.email,
            name: existingProfile.name,
            role: (existingProfile.role as UserRole),
            avatar: existingProfile.avatar,
            status: existingProfile.status || 'Active',
            lastLogin: new Date().toISOString()
          });
          return;
        }
      }
    } catch(e) {}

    setUserProfile({
      id: sUser.id,
      email,
      name: metadataName,
      role: inferredRole,
      status: 'Active',
      lastLogin: new Date().toISOString()
    });
  };
`);


authContext = authContext.replace(/const logout = async \(\) => \{[\s\S]*?\};/s, `
  const logout = async () => {
    setAuthError(null);
    try {
      const token = localStorage.getItem('auth_token');
      if (token) {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: { 'Authorization': \`Bearer \${token}\` }
        });
      }
    } catch (err) {}
    
    localStorage.removeItem('auth_token');
    setBackendUser(null);
    setSession(null);
    setUserProfile(null);
  };
`);

fs.writeFileSync('src/context/AuthContext.tsx', authContext, 'utf-8');
console.log('Patched AuthContext.tsx');
