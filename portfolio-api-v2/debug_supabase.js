const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

async function check() {
    console.log("Checking Supabase connection...");
    console.log("URL:", supabaseUrl);
    
    try {
        const { data: projects, error: pError } = await supabase.from('projects').select('count');
        if (pError) console.error("Projects Error:", pError);
        else console.log("Projects connected, count:", projects);

        const { data: posts, error: poError } = await supabase.from('posts').select('count');
        if (poError) console.error("Posts Error:", poError);
        else console.log("Posts connected, count:", posts);
        
    } catch (err) {
        console.error("Fatal fetch error:", err);
    }
}

check();
