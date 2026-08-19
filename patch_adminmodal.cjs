const fs = require('fs');

let admin = fs.readFileSync('src/components/AdminPanelModal.tsx', 'utf-8');

const regex = /\/\/ Auto-save simulation indicator when content changes[\s\S]*?return \(\) => clearTimeout\(timer\);\s*\}, \[content\]\);/;

const replacement = `
  // Auto-save via Express Backend API
  useEffect(() => {
    setSaveStatus('unsaved');
    
    const abortController = new AbortController();
    const token = localStorage.getItem('auth_token');

    const timer = setTimeout(async () => {
      if (!token) {
        setSaveStatus('error');
        showToast('Unable to connect to the TICOSO server. Your changes were not saved.');
        return;
      }
      
      setSaveStatus('saving');
      try {
        const res = await fetch('/api/content', {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': \`Bearer \${token}\`
          },
          body: JSON.stringify(content),
          signal: abortController.signal
        });
        
        if (res.ok) {
          setSaveStatus('saved');
          setLastSavedTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        } else {
          setSaveStatus('error');
          showToast('Unable to connect to the TICOSO server. Your changes were not saved.');
        }
      } catch (err: any) {
        if (err.name !== 'AbortError') {
          setSaveStatus('error');
          showToast('Unable to connect to the TICOSO server. Your changes were not saved.');
        }
      }
    }, 1500);

    return () => {
      clearTimeout(timer);
      abortController.abort();
    };
  }, [content]);
`;

admin = admin.replace(regex, replacement.trim());
fs.writeFileSync('src/components/AdminPanelModal.tsx', admin, 'utf-8');
console.log('Patched AdminPanelModal.tsx');
