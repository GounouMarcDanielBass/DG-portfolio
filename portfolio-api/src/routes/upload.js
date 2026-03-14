const express = require('express')
const router = express.Router()
const multer = require('multer')
const uploadController = require('../controllers/uploadController')
const { requireAuth, requireAdmin } = require('../middleware/auth')

// Set up multer memory storage
const storage = multer.memoryStorage()
const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  }
})

// POST /api/upload - Secured for admin only
router.post('/', requireAuth, requireAdmin, upload.single('image'), uploadController.uploadImage)

module.exports = router
