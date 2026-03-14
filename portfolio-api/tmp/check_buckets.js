require('dotenv').config({ path: 'f:/DG portfolio/portfolio-api/.env' });
const { createClient } = require('@supabase/supabase-js');

async function checkStorage() {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseServiceKey) {
    console.error('Missing env vars');
    return;
  }

  const supabase = createClient(supabaseUrl, supabaseServiceKey);

  console.log('Checking buckets...');
  const { data, error } = await supabase.storage.listBuckets();

  if (error) {
    console.error('Error listing buckets:', error);
    return;
  }

  console.log('Existing buckets:', data.map(b => b.name));

  const bucketName = 'portfolio-images';
  const bucketExists = data.some(b => b.name === bucketName);

  if (!bucketExists) {
    console.log(`Bucket "${bucketName}" not found. Creating it...`);
    const { data: newBucket, error: createError } = await supabase.storage.createBucket(bucketName, {
      public: true,
      allowedMimeTypes: ['image/png', 'image/jpeg', 'image/gif', 'image/webp'],
      fileSizeLimit: 5242880 // 5MB
    });

    if (createError) {
      console.error('Error creating bucket:', createError);
    } else {
      console.log('Bucket created successfully:', newBucket);
    }
  } else {
    console.log(`Bucket "${bucketName}" already exists.`);
  }
}

checkStorage();
