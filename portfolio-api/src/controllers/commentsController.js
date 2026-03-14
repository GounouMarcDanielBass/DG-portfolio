const supabase = require('../config/supabase')

// ─────────────────────────────────────────────
// GET comments for a post or project
// ─────────────────────────────────────────────
const getComments = async (req, res) => {
  const { target_type, target_id } = req.params

  try {
    const { data, error } = await supabase
      .from('comments')
      .select(`
        id, content, created_at,
        profiles:user_id (username, avatar_url)
      `)
      .eq('target_type', target_type)
      .eq('target_id', target_id)
      .order('created_at', { ascending: true })

    if (error) throw error
    res.json({ comments: data })
  } catch (err) {
    console.error('getComments error:', err)
    res.status(500).json({ error: 'Failed to fetch comments' })
  }
}

// ─────────────────────────────────────────────
// POST a comment (authenticated users)
// ─────────────────────────────────────────────
const createComment = async (req, res) => {
  const { content, target_type, target_id } = req.body

  if (!content || !target_type || !target_id) {
    return res.status(400).json({ error: 'Content, target_type, and target_id are required' })
  }

  if (!['post', 'project'].includes(target_type)) {
    return res.status(400).json({ error: 'target_type must be "post" or "project"' })
  }

  try {
    const { data, error } = await supabase
      .from('comments')
      .insert([{
        content,
        target_type,
        target_id,
        user_id: req.user.id
      }])
      .select(`
        id, content, created_at,
        profiles:user_id (username, avatar_url)
      `)
      .single()

    if (error) throw error

    // Update comment count on the target
    await supabase.rpc('increment_comment_count', { p_target_type: target_type, p_target_id: target_id })

    res.status(201).json({ message: 'Comment posted', comment: data })
  } catch (err) {
    console.error('createComment error:', err)
    res.status(500).json({ error: 'Failed to post comment' })
  }
}

// ─────────────────────────────────────────────
// DELETE a comment (admin or comment owner)
// ─────────────────────────────────────────────
const deleteComment = async (req, res) => {
  const { id } = req.params
  const adminEmail = process.env.ADMIN_EMAIL
  const isAdmin = req.user.email === adminEmail

  try {
    const { data: comment } = await supabase
      .from('comments')
      .select('user_id, target_type, target_id')
      .eq('id', id)
      .single()

    if (!comment) return res.status(404).json({ error: 'Comment not found' })

    if (!isAdmin && comment.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Not authorized to delete this comment' })
    }

    const { error } = await supabase.from('comments').delete().eq('id', id)
    if (error) throw error
    res.json({ message: 'Comment deleted' })
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete comment' })
  }
}

module.exports = { getComments, createComment, deleteComment }
