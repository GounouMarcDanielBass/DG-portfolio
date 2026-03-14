const supabase = require('../config/supabase')

// ─────────────────────────────────────────────
// GET all projects (public)
// ─────────────────────────────────────────────
const getAllProjects = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('projects')
      .select('id, title, description, tech_stack, cover_image, github_url, live_url, featured, likes_count, created_at')
      .order('created_at', { ascending: false })

    if (error) throw error
    res.json({ projects: data })
  } catch (err) {
    console.error('getAllProjects error:', err)
    res.status(500).json({ error: 'Failed to fetch projects' })
  }
}

// ─────────────────────────────────────────────
// GET single project (public)
// ─────────────────────────────────────────────
const getProjectById = async (req, res) => {
  const { id } = req.params
  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('id', id)
      .single()

    if (error || !data) return res.status(404).json({ error: 'Project not found' })
    res.json({ project: data })
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch project' })
  }
}

// ─────────────────────────────────────────────
// CREATE a project (admin only)
// ─────────────────────────────────────────────
const createProject = async (req, res) => {
  const { title, description, tech_stack, cover_image, github_url, live_url, featured } = req.body

  if (!title || !description) {
    return res.status(400).json({ error: 'Title and description are required' })
  }

  try {
    const { data, error } = await supabase
      .from('projects')
      .insert([{
        title,
        description,
        tech_stack: tech_stack || [],
        cover_image: cover_image || null,
        github_url: github_url || null,
        live_url: live_url || null,
        featured: featured || false
      }])
      .select()
      .single()

    if (error) throw error
    res.status(201).json({ message: 'Project created successfully', project: data })
  } catch (err) {
    console.error('createProject error:', err)
    res.status(500).json({ error: 'Failed to create project' })
  }
}

// ─────────────────────────────────────────────
// UPDATE a project (admin only)
// ─────────────────────────────────────────────
const updateProject = async (req, res) => {
  const { id } = req.params
  const updates = req.body

  try {
    const { data, error } = await supabase
      .from('projects')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    res.json({ message: 'Project updated', project: data })
  } catch (err) {
    res.status(500).json({ error: 'Failed to update project' })
  }
}

// ─────────────────────────────────────────────
// DELETE a project (admin only)
// ─────────────────────────────────────────────
const deleteProject = async (req, res) => {
  const { id } = req.params
  try {
    const { error } = await supabase.from('projects').delete().eq('id', id)
    if (error) throw error
    res.json({ message: 'Project deleted' })
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete project' })
  }
}

module.exports = { getAllProjects, getProjectById, createProject, updateProject, deleteProject }
