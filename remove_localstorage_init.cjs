const fs = require('fs');

let content = fs.readFileSync('src/context/ContentContext.tsx', 'utf-8');

const regex = /const \[content, setContent\] = useState<SiteContent>\(\(\) => \{[\s\S]*?return defaultSiteContent;\s*\}\);/;

const replacement = `
  const [content, setContent] = useState<SiteContent>(defaultSiteContent);
`;

content = content.replace(regex, replacement.trim());

fs.writeFileSync('src/context/ContentContext.tsx', content, 'utf-8');
console.log('Removed localStorage initialization from ContentContext.tsx');
