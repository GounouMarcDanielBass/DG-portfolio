const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

const mapping = {
    'Mobile App': 'Mobile Development',
    'Web App': 'Web Development',
    'IoT': 'Embedded Systems & IoT',
    'AI / Data': 'AI & Data Science',
    'Other': 'Web Development'
};

async function updateProjects() {
    const { data: projects, error } = await supabase.from('projects').select('id, category');
    if (error) {
        console.error(error);
        return;
    }

    for (const p of projects) {
        if (mapping[p.category]) {
            const newCat = mapping[p.category];
            console.log(`Updating project ${p.id}: ${p.category} -> ${newCat}`);
            const { error: updateErr } = await supabase.from('projects')
                .update({ category: newCat })
                .eq('id', p.id);
            if (updateErr) console.error(`Error updating ${p.id}:`, updateErr);
        }
    }
    console.log('Update complete.');
}

updateProjects();
