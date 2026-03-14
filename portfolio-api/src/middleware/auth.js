const jwt = require('jsonwebtoken')
const supabase = require('../config/supabase')

/**
 * Middleware to verify that the user is authenticated
 * It checks the Authorization header for a Bearer token
 */
const requireAuth = async (req, res, next) => {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      error: 'Unauthorized',
      message: 'Please login to perform this action'
    })
  }

  const token = authHeader.split(' ')[1]

  try {
    // Verify the token with Supabase
    const { data: { user }, error } = await supabase.auth.getUser(token)

    if (error || !user) {
      return res.status(401).json({
        error: 'Unauthorized',
        message: 'Invalid or expired token. Please login again.'
      })
    }

    req.user = user
    next()
  } catch (err) {
    console.error('Auth middleware error:', err)
    return res.status(500).json({ error: 'Server error during authentication' })
  }
}

/**
 * Middleware to check if the authenticated user is an admin
 * Must come AFTER requireAuth middleware
 */
const requireAdmin = (req, res, next) => {
  const adminEmail = process.env.ADMIN_EMAIL

  if (!req.user || req.user.email !== adminEmail) {
    return res.status(403).json({
      error: 'Forbidden',
      message: 'You do not have permission to perform this action'
    })
  }

  next()
}

module.exports = { requireAuth, requireAdmin }
