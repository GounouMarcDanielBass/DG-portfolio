require('dotenv').config({ path: 'f:/DG portfolio/portfolio-api/.env' });
const { createClient } = require('@supabase/supabase-js');

async function checkUser() {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseServiceKey) {
    console.error('Missing env vars');
    return;
  }

  const supabase = createClient(supabaseUrl, supabaseServiceKey);

  console.log('Checking users...');
  const { data, error } = await supabase.auth.admin.listUsers();

  if (error) {
    console.error('Error listing users:', error);
    return;
  }

  const elena = data.users.find(u => u.email === 'elena@gmail.com');
  if (elena) {
    console.log('User Elena found!');
    console.log('Metadata:', elena.user_metadata);
  } else {
    console.log('User Elena NOT found in the list.');
  }
}

checkUser();
