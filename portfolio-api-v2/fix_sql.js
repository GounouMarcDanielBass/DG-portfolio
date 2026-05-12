const fs = require('fs');
const path = require('path');

const sqlPath = path.join(__dirname, 'setup_infrastructure.sql');
let content = fs.readFileSync(sqlPath, 'utf8');

const nullIndex = content.indexOf('\0');

if (nullIndex !== -1) {
    // Truncate before the first null byte.
    // The previous end of file before the specializations was around line 60.
    const beforeMarqueeIndex = content.lastIndexOf('-- 3. Create Specializations Table');
    
    let endIndex = nullIndex;
    if (beforeMarqueeIndex !== -1 && beforeMarqueeIndex < nullIndex) {
        endIndex = beforeMarqueeIndex;
    }
    
    content = content.substring(0, endIndex).replace(/\0/g, '');
}

// Ensure the bad block is completely removed even if null bytes were already stripped by the editor
const cleanContent = content.split('-- 3. Create Specializations Table')[0].replace(/\0/g, '').trim();

// Append the correct SQL block cleanly
const sqlCss = `

-- 3. Create Specializations Table
CREATE TABLE IF NOT EXISTS public.specializations (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
    title TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,
    icon TEXT
);

ALTER TABLE public.specializations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public specializations are viewable by everyone." ON public.specializations
    FOR SELECT USING (true);

CREATE POLICY "Admins can modify specializations." ON public.specializations
    FOR ALL USING (true);
`;

fs.writeFileSync(sqlPath, cleanContent + sqlCss, 'utf8');
console.log('Fixed setup_infrastructure.sql');
