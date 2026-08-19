const fs = require('fs');

let modal = fs.readFileSync('src/components/Auth/AuthModal.tsx', 'utf-8');

modal = modal.replace(/SupabaseAuthModal/g, 'AuthModal');
modal = modal.replace(/Supabase Auth/g, 'Auth');
modal = modal.replace(/Supabase migration in progress/g, '');
modal = modal.replace(/in Supabase/gi, '');
modal = modal.replace(/via Supabase Auth/gi, '');
modal = modal.replace(/with Supabase/gi, '');
modal = modal.replace(/Supabase Dashboard/g, 'Dashboard');
modal = modal.replace(/Supabase/g, 'System');

fs.writeFileSync('src/components/Auth/AuthModal.tsx', modal, 'utf-8');
console.log('Patched AuthModal.tsx');
