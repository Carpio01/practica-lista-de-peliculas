import {cp,mkdir,writeFile} from 'node:fs/promises';
const url = process.env.SUPABASE_URL?.trim().replace(/\/$/,'');
const key = process.env.SUPABASE_PUBLISHABLE_KEY?.trim();
if (!url || !/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url) || !key?.startsWith('sb_publishable_')) throw new Error('Configura SUPABASE_URL y SUPABASE_PUBLISHABLE_KEY (solo clave publicable).');
await mkdir('dist',{recursive:true});
await cp('site','dist',{recursive:true});
await writeFile('dist/config.js','export default '+JSON.stringify({url,key})+';\n');
