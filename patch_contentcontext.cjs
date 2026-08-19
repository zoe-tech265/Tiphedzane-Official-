const fs = require('fs');

let content = fs.readFileSync('src/context/ContentContext.tsx', 'utf-8');

// We need to inject an initialization effect
const initEffect = `
  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await fetch('/api/content');
        if (res.ok) {
          const data = await res.json();
          if (data.success && data.content) {
            setContent((prev) => ({
              ...prev,
              ...data.content
            }));
          }
        }
      } catch (err) {
        console.error('Failed to fetch initial content:', err);
      }
    };
    fetchContent();
  }, []);
`;

// Insert the init effect before the history engine
content = content.replace(/\/\/ History Engine \(Undo \/ Redo\)/, initEffect + '\n  // History Engine (Undo / Redo)');

fs.writeFileSync('src/context/ContentContext.tsx', content, 'utf-8');
console.log('Patched ContentContext.tsx with initial fetch.');
