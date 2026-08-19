const fs = require('fs');
let content = fs.readFileSync('src/components/Auth/AuthModal.tsx', 'utf-8');

// Remove bypassLogin from useAuth
content = content.replace(/bypassLogin,\s*/g, '');

// Fix handleLoginSubmit
const handleLoginSubmitRegex = /const handleLoginSubmit = async \(e: React\.FormEvent\) => \{[\s\S]*?finally \{/m;
const newHandleLoginSubmit = `const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    setLocalSuccess(null);
    if (!email || !email.includes('@')) {
      setLocalError('Please enter a valid email address.');
      return;
    }
    if (!password) {
      setLocalError('Please enter your password.');
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await login(email, password, rememberMe);
      if (res.success) {
        if (showToast) showToast('Signed in successfully via Auth!');
        onClose();
      } else {
        setLocalError(res.error || 'Login failed. Please check your credentials.');
      }
    } catch (err: any) {
      setLocalError(err?.message || 'Login failed.');
    } finally {`;
content = content.replace(handleLoginSubmitRegex, newHandleLoginSubmit);

// Remove Quick Bypass Action Banner and Tabs
const tabsRegex = /\{\/\* Mode Selector Tabs \(Login vs Register\) \*\/\}(.|\n)*?\{\/\* Messages \*\/\}/m;
content = content.replace(tabsRegex, '{/* Messages */}');

// Optional: clean up signup view (if it exists)
const signUpViewRegex = /viewMode === 'signup' && \((.|\n)*?\)\}/m;
// Let's just remove the tabs; viewMode is 'login' by default so it won't render signup.
// We should also replace the top instruction text
content = content.replace(/\{viewMode === 'signup' && 'Register a new admin user account '\}/, '');
fs.writeFileSync('src/components/Auth/AuthModal.tsx', content, 'utf-8');
console.log('Fixed AuthModal.tsx');
