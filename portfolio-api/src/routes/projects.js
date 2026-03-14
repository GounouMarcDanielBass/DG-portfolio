const express = require('express')
const router = express.Router()
const { getAllProjects, getProjectById, createProject, updateProject, deleteProject } = require('../controllers/projectsController')
const { requireAuth, requireAdmin } = require('../middleware/auth')

// Public routes
router.get('/', getAllProjects)
router.get('/:id', getProjectById)

// Admin-only routes
router.post('/', requireAuth, requireAdmin, createProject)
router.put('/:id', requireAuth, requireAdmin, updateProject)
router.delete('/:id', requireAuth, requireAdmin, deleteProject)

module.exports = router
