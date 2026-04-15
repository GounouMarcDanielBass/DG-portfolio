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

// ==========================================
// 3. POSTS (BLOG) CRUD
// ==========================================
app.get('/api/posts', async (req, res) => {
    try {
        const { data, error } = await supabase.from('posts').select('*').order('created_at', { ascending: false });
        if (error) throw error;
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/posts/:slug', async (req, res) => {
    try {
        const { slug } = req.params;
        const { data, error } = await supabase.from('posts').select('*').eq('slug', slug).single();
        if (error) throw error;
        res.json(data);
    } catch (error) {
        res.status(404).json({ error: 'Post not found' });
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

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
