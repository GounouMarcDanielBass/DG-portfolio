const supabase = require('../config/supabase')

// ─────────────────────────────────────────────
// GET all posts (public)
// ─────────────────────────────────────────────
const getAllPosts = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('posts')
      .select(`
        id, title, slug, excerpt, cover_image, published_at, created_at,
        likes_count, comments_count
      `)
      .eq('published', true)
      .order('published_at', { ascending: false })

    if (error) throw error
    res.json({ posts: data })
  } catch (err) {
    console.error('getAllPosts error:', err)
    res.status(500).json({ error: 'Failed to fetch posts' })
  }
}

// ─────────────────────────────────────────────
// GET a single post by slug (public)
// ─────────────────────────────────────────────
const getPostBySlug = async (req, res) => {
  const { slug } = req.params
  try {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .eq('slug', slug)
      .eq('published', true)
      .single()

    if (error || !data) return res.status(404).json({ error: 'Post not found' })
    res.json({ post: data })
  } catch (err) {
    console.error('getPostBySlug error:', err)
    res.status(500).json({ error: 'Failed to fetch post' })
  }
}

// ─────────────────────────────────────────────
// CREATE a post (admin only)
// ─────────────────────────────────────────────
const createPost = async (req, res) => {
  const { title, slug, content, excerpt, cover_image, tags } = req.body

  if (!title || !slug || !content) {
    return res.status(400).json({ error: 'Title, slug, and content are required' })
  }

  try {
    const { data, error } = await supabase
      .from('posts')
      .insert([{
        title,
        slug,
        content,
        excerpt: excerpt || content.substring(0, 160),
        cover_image: cover_image || null,
        tags: tags || [],
        published: true,
        published_at: new Date().toISOString(),
        author_id: req.user.id
      }])
      .select()
      .single()

    if (error) throw error
    res.status(201).json({ message: 'Post created successfully', post: data })
  } catch (err) {
    console.error('createPost error:', err)
    res.status(500).json({ error: 'Failed to create post' })
  }
}

// ─────────────────────────────────────────────
// UPDATE a post (admin only)
// ─────────────────────────────────────────────
const updatePost = async (req, res) => {
  const { id } = req.params
  const { title, content, excerpt, cover_image, tags, published } = req.body

  try {
    const { data, error } = await supabase
      .from('posts')
      .update({ title, content, excerpt, cover_image, tags, published })
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    res.json({ message: 'Post updated', post: data })
  } catch (err) {
    console.error('updatePost error:', err)
    res.status(500).json({ error: 'Failed to update post' })
  }
}

// ─────────────────────────────────────────────
// DELETE a post (admin only)
// ─────────────────────────────────────────────
const deletePost = async (req, res) => {
  const { id } = req.params
  try {
    const { error } = await supabase.from('posts').delete().eq('id', id)
    if (error) throw error
    res.json({ message: 'Post deleted successfully' })
  } catch (err) {
    console.error('deletePost error:', err)
    res.status(500).json({ error: 'Failed to delete post' })
  }
}

module.exports = { getAllPosts, getPostBySlug, createPost, updatePost, deletePost }
