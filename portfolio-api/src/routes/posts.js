const express = require('express')
const router = express.Router()
const { getAllPosts, getPostBySlug, createPost, updatePost, deletePost } = require('../controllers/postsController')
const { requireAuth, requireAdmin } = require('../middleware/auth')

// Public routes
router.get('/', getAllPosts)
router.get('/:slug', getPostBySlug)

// Admin-only routes
router.post('/', requireAuth, requireAdmin, createPost)
router.put('/:id', requireAuth, requireAdmin, updatePost)
router.delete('/:id', requireAuth, requireAdmin, deletePost)

module.exports = router
