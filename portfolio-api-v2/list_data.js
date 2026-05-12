const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

async function checkProjects() {
    const { data, error } = await supabase.from('projects').select('title, category');
    if (error) {
        console.error(error);
        return;
    }
    console.log('--- PROJECTS ---');
    data.forEach(p => console.log(`[${p.category}] ${p.title}`));
    
    const { data: specs, error: specErr } = await supabase.from('specializations').select('title');
    if (specErr) {
        console.error(specErr);
        return;
    }
    console.log('\n--- SPECIALIZATIONS ---');
    specs.forEach(s => console.log(s.title));
}

checkProjects();
