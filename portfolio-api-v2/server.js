const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');
const multer = require('multer');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json());

// Supabase Init (using Service Role for admin overrides like Storage uploads)
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

// Multer Setup (Memory Storage for forwarding to Supabase)
const upload = multer({ storage: multer.memoryStorage() });

// ==========================================
// 0. CONTACT EMAIL
// ==========================================
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

// Rate limit: 5 submissions per hour per IP
const contactHits = new Map();
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
const RATE_LIMIT_MAX = 5;

function rateLimit(req, res, next) {
  const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim()
    || req.socket.remoteAddress;
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const timestamps = (contactHits.get(ip) || []).filter(t => t > windowStart);

  if (timestamps.length >= RATE_LIMIT_MAX) {
    return res.status(429).json({ error: 'Too many requests. Try again later.' });
  }

  timestamps.push(now);
  contactHits.set(ip, timestamps);
  next();
}

function sanitize(str) {
  return (str || '').replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, '').trim();
}

app.post('/api/contact', rateLimit, async (req, res) => {
  try {
    let { name, email, phone, message, company } = req.body;

    // Honeypot: bots fill this hidden field
    if (company) {
      return res.json({ ok: true });
    }

    name = sanitize(name);
    email = sanitize(email);
    phone = sanitize(phone);
    message = sanitize(message);

    // Validation
    const errors = [];
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Valid email is required.');
    if (!message || message.length < 10) errors.push('Message must be at least 10 characters.');
    if (message && message.length > 5000) errors.push('Message is too long.');
    if (name && name.length > 100) errors.push('Name is too long.');
    if (errors.length) {
      return res.status(400).json({ error: errors.join(' ') });
    }

    const toEmail = process.env.ADMIN_EMAIL || 'marcdanielbassgounou@gmail.com';

    await transporter.sendMail({
      from: `"Portfolio Form" <${process.env.GMAIL_USER}>`,
      to: toEmail,
      replyTo: email,
      subject: name ? `Portfolio message from ${name}` : 'Portfolio message',
      text: [
        `From: ${name || 'Anonymous'}`,
        `Email: ${email}`,
        phone ? `Phone: ${phone}` : '',
        '',
        '—',
        message,
      ].filter(Boolean).join('\n'),
      html: [
        '<h2>New portfolio message</h2>',
        `<p><strong>From:</strong> ${name ? name.replace(/</g, '&lt;') : 'Anonymous'}</p>`,
        `<p><strong>Email:</strong> <a href="mailto:${email}">${email.replace(/</g, '&lt;')}</a></p>`,
        phone ? `<p><strong>Phone:</strong> ${phone.replace(/</g, '&lt;')}</p>` : '',
        '<hr/>',
        `<p>${message.replace(/</g, '&lt;').replace(/\n/g, '<br/>')}</p>`,
      ].filter(Boolean).join('\n'),
    });

    res.json({ ok: true });
  } catch (error) {
    console.error('[Contact] Error:', error.message);
    res.status(500).json({ error: 'Failed to send message.' });
  }
});

// Basic Health Check
app.get('/', (req, res) => res.send('Portfolio API v2 is running...'));

// ==========================================
// 1. FILE UPLOAD (Supabase Storage)
// ==========================================
app.post('/api/upload', upload.single('image'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No image uploaded' });
        }

        const file = req.file;
        const fileExt = file.originalname.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
        const filePath = `${fileName}`; // root of 'uploads' bucket

        // Ensure bucket exists or create it (requires Service Role Key)
        // Usually, it's better to create the bucket manually in the dashboard: "uploads" -> Public
        // But we will just try to upload.
        
        const { data, error } = await supabase.storage
            .from('uploads')
            .upload(filePath, file.buffer, {
                contentType: file.mimetype,
                cacheControl: '3600',
                upsert: false
            });

        if (error) {
            console.error("Storage upload error:", error);
            throw error;
        }

        const { data: publicUrlData } = supabase.storage
            .from('uploads')
            .getPublicUrl(filePath);

        res.json({ imageUrl: publicUrlData.publicUrl });
    } catch (error) {
        console.error("Upload error details:", error);
        res.status(500).json({ error: error.message });
    }
});

// ==========================================
// 2. PROJECTS CRUD
// ==========================================
app.get('/api/projects', async (req, res) => {
    try {
        const { data, error } = await supabase.from('projects').select('*').order('created_at', { ascending: false });
        if (error) throw error;
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/projects/single/:id', async (req, res) => {
    const { id } = req.params;
    console.log(`[API] Fetching project detail for ID: ${id}`);
    try {
        const { data, error } = await supabase.from('projects').select('*').eq('id', id).single();
        if (error) throw error;
        res.json(data);
    } catch (error) {
        console.error(`[Error] Project ${id}:`, error.message);
        res.status(404).json({ error: `Project not found. ${error.message}` });
    }
});

app.post('/api/projects', async (req, res) => {
    try {
        const { title, category, description, image_url, project_url, tech_stack } = req.body;
        const { data, error } = await supabase.from('projects').insert([{ title, category, description, image_url, project_url, tech_stack }]).select();
        if (error) throw error;
        res.json(data[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/projects/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { error } = await supabase.from('projects').delete().eq('id', id);
        if (error) throw error;
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/projects/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { title, category, description, image_url, project_url, tech_stack } = req.body;
        const { data, error } = await supabase.from('projects').update({ title, category, description, image_url, project_url, tech_stack }).eq('id', id).select();
        if (error) throw error;
        res.json(data[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ==========================================
// 3. POSTS (BLOG) CRUD
// ==========================================
app.get('/api/posts', async (req, res) => {
    try {
        const { data, error } = await supabase.from('posts').select('*, comments(count)').order('created_at', { ascending: false });
        if (error) throw error;
        const enriched = data.map(post => ({
            ...post,
            comments_count: post.comments?.[0]?.count || 0
        }));
        res.json(enriched);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/posts/:slug', async (req, res) => {
    try {
        const { slug } = req.params;
        const { data, error } = await supabase.from('posts').select('*, comments(count)').eq('slug', slug).single();
        if (error) throw error;
        res.json({ ...data, comments_count: data.comments?.[0]?.count || 0 });
    } catch (error) {
        res.status(404).json({ error: 'Post not found' });
    }
});

app.get('/api/posts/single/:id', async (req, res) => {
    const { id } = req.params;
    console.log(`[API] Fetching blog detail for ID: ${id}`);
    try {
        const { data, error } = await supabase.from('posts').select('*').eq('id', id).single();
        if (error) throw error;
        res.json(data);
    } catch (error) {
        console.error(`[Error] Blog ${id}:`, error.message);
        res.status(404).json({ error: `Blog post not found. ${error.message}` });
    }
});

app.post('/api/posts', async (req, res) => {
    try {
        const { title, slug, category, excerpt, content, image_url, author } = req.body;
        const { data, error } = await supabase.from('posts').insert([{ title, slug, category, excerpt, content, image_url, author }]).select();
        if (error) throw error;
        res.json(data[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/posts/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { error } = await supabase.from('posts').delete().eq('id', id);
        if (error) throw error;
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/posts/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { title, slug, category, excerpt, content, image_url, author } = req.body;
        const { data, error } = await supabase.from('posts').update({ title, slug, category, excerpt, content, image_url, author }).eq('id', id).select();
        if (error) throw error;
        res.json(data[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Like a post
app.post('/api/posts/:id/like', async (req, res) => {
    try {
        const { id } = req.params;
        const { data: post, error: fetchError } = await supabase.from('posts').select('likes_count').eq('id', id).single();
        if (fetchError) throw fetchError;

        const { error: updateError } = await supabase.from('posts').update({ likes_count: (post.likes_count || 0) + 1 }).eq('id', id);
        if (updateError) throw updateError;
        res.json({ success: true, new_count: (post.likes_count || 0) + 1 });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ==========================================
// 4. COMMENTS CRUD
// ==========================================
app.get('/api/posts/:id/comments', async (req, res) => {
    try {
        const { id } = req.params;
        const { data, error } = await supabase.from('comments').select('*').eq('post_id', id).order('created_at', { ascending: true });
        if (error) throw error;
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/posts/:id/comments', async (req, res) => {
    try {
        const { id } = req.params;
        const { author_name, content, user_id } = req.body;
        const { data, error } = await supabase.from('comments').insert([{ post_id: id, user_name: author_name, content, user_id }]).select();
        if (error) throw error;
        res.json(data[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ==========================================
// 5. USER PROFILES
// ==========================================
app.get('/api/profiles/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { data, error } = await supabase.from('profiles').select('*').eq('id', id).single();
        if (error) throw error;
        res.json(data);
    } catch (error) {
        res.status(404).json({ error: 'Profile not found' });
    }
});

app.put('/api/profiles/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { full_name, avatar_url } = req.body;
        const { data, error } = await supabase.from('profiles').upsert([{ id, full_name, avatar_url, updated_at: new Date() }]).select();
        if (error) throw error;
        res.json(data[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ==========================================
// 6. SPECIALIZATIONS
// ==========================================
app.get('/api/specializations', async (req, res) => {
    try {
        const { data, error } = await supabase.from('specializations').select('*').order('created_at', { ascending: true });
        if (error) throw error;
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/specializations/stats', async (req, res) => {
    try {
        const { data: specs, error: specErr } = await supabase.from('specializations').select('*');
        if (specErr) throw specErr;

        const { data: projects, error: projErr } = await supabase.from('projects').select('category');
        if (projErr) throw projErr;

        const stats = specs.map(spec => {
            const count = projects.filter(p => (p.category || '').toLowerCase() === spec.title.toLowerCase()).length;
            return { ...spec, count };
        });

        res.json(stats);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/specializations', async (req, res) => {
    try {
        const { title, slug, description, icon } = req.body;
        const { data, error } = await supabase.from('specializations').insert([{ title, slug, description, icon }]).select();
        if (error) throw error;
        res.json(data[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/specializations/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { title, slug, description, icon } = req.body;
        const { data, error } = await supabase.from('specializations').update({ title, slug, description, icon }).eq('id', id).select();
        if (error) throw error;
        res.json(data[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/specializations/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { error } = await supabase.from('specializations').delete().eq('id', id);
        if (error) throw error;
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// JSON 404 Handler for all other routes
app.use((req, res) => {
    res.status(404).json({ error: `Route ${req.originalUrl} not found on this server.` });
});

app.listen(port, () => {
    console.log(`Portfolio API v2 running at http://localhost:${port}`);
});
