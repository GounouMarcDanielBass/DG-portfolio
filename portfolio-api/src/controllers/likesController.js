const supabase = require('../config/supabase')

// ─────────────────────────────────────────────
// TOGGLE a like (like/unlike)
// ─────────────────────────────────────────────
const toggleLike = async (req, res) => {
  const { target_type, target_id } = req.body
  const user_id = req.user.id

  if (!target_type || !target_id) {
    return res.status(400).json({ error: 'target_type and target_id are required' })
  }

  if (!['post', 'project'].includes(target_type)) {
    return res.status(400).json({ error: 'target_type must be "post" or "project"' })
  }

  try {
    // Check if like already exists
    const { data: existingLike } = await supabase
      .from('likes')
      .select('id')
      .eq('user_id', user_id)
      .eq('target_type', target_type)
      .eq('target_id', target_id)
      .single()

    if (existingLike) {
      // Already liked — remove the like (unlike)
      await supabase.from('likes').delete().eq('id', existingLike.id)
      await supabase.rpc('decrement_likes_count', { p_target_type: target_type, p_target_id: target_id })
      return res.json({ liked: false, message: 'Like removed' })
    } else {
      // Not liked yet — add a like
      await supabase.from('likes').insert([{ user_id, target_type, target_id }])
      await supabase.rpc('increment_likes_count', { p_target_type: target_type, p_target_id: target_id })
      return res.json({ liked: true, message: 'Like added' })
    }
  } catch (err) {
    console.error('toggleLike error:', err)
    res.status(500).json({ error: 'Failed to toggle like' })
  }
}

// ─────────────────────────────────────────────
// GET like status for a user
// ─────────────────────────────────────────────
const getLikeStatus = async (req, res) => {
  const { target_type, target_id } = req.params
  const user_id = req.user.id

  try {
    const { data } = await supabase
      .from('likes')
      .select('id')
      .eq('user_id', user_id)
      .eq('target_type', target_type)
      .eq('target_id', target_id)
      .single()

    res.json({ liked: !!data })
  } catch (err) {
    res.json({ liked: false })
  }
}

module.exports = { toggleLike, getLikeStatus }
