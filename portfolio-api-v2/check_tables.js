const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

async function checkSchema() {
    console.log("Checking for 'profiles' and 'comments' tables...");
    
    const { data: profiles, error: pError } = await supabase.from('profiles').select('*').limit(1);
    const { data: comments, error: cError } = await supabase.from('comments').select('*').limit(1);

    if (pError) console.log("'profiles' table missing or inaccessible:", pError.message);
    else console.log("'profiles' table exists.");

    if (cError) console.log("'comments' table missing or inaccessible:", cError.message);
    else console.log("'comments' table exists.");
}

checkSchema();
