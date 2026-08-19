const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else if (file.endsWith('.ts') || file.endsWith('.tsx')) {
      results.push(file);
    }
  });
  return results;
}

const files = walk('./src');

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf-8');
  if (content.match(/supabase/i)) {
    content = content.replace(/SupabaseAuthModal/g, 'AuthModal');
    content = content.replace(/uploadFileToSupabaseStorage/g, 'uploadFileToStorage');
    content = content.replace(/testSupabaseConnection/g, 'testBackendConnection');
    content = content.replace(/setSupabaseStatus/g, 'setBackendStatus');
    content = content.replace(/supabaseStatus/g, 'backendStatus');
    content = content.replace(/setIsTestingSupabase/g, 'setIsTestingBackend');
    content = content.replace(/isTestingSupabase/g, 'isTestingBackend');
    content = content.replace(/SupabaseConfigState/g, 'BackendConfigState');
    content = content.replace(/setSupabaseConfig/g, 'setBackendConfig');
    content = content.replace(/supabaseConfig/g, 'backendConfig');
    content = content.replace(/VITE_SUPABASE_URL/g, 'API_URL');
    content = content.replace(/VITE_SUPABASE_ANON_KEY/g, 'API_KEY');
    
    // Texts
    content = content.replace(/Supabase migration in progress/gi, 'System upgrade in progress');
    content = content.replace(/Supabase Migration/gi, 'System Migration');
    content = content.replace(/Supabase Auth/gi, 'Authentication');
    content = content.replace(/Supabase Backend/gi, 'Central Backend');
    content = content.replace(/Supabase Storage/gi, 'Cloud Storage');
    content = content.replace(/Supabase DB/gi, 'Database');
    content = content.replace(/Supabase cloud infrastructure/gi, 'central cloud infrastructure');
    content = content.replace(/Supabase status/gi, 'Backend status');
    content = content.replace(/Supabase/g, 'System');
    
    fs.writeFileSync(file, content, 'utf-8');
  }
});

console.log('Replaced all Supabase references.');
