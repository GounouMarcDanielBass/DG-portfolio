const express = require('express')
const router = express.Router()
const { getComments, createComment, deleteComment } = require('../controllers/commentsController')
const { requireAuth } = require('../middleware/auth')

// Public — get comments for a post or project
router.get('/:target_type/:target_id', getComments)

// Authenticated — post a comment
router.post('/', requireAuth, createComment)

// Authenticated — delete own comment (or admin can delete any)
router.delete('/:id', requireAuth, deleteComment)

module.exports = router
