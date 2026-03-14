const express = require('express')
const router = express.Router()
const { toggleLike, getLikeStatus } = require('../controllers/likesController')
const { requireAuth } = require('../middleware/auth')

// Authenticated — toggle like
router.post('/', requireAuth, toggleLike)

// Authenticated — check if user liked something
router.get('/:target_type/:target_id', requireAuth, getLikeStatus)

module.exports = router
