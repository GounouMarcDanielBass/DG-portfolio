const express = require('express')
const cors = require('cors')
require('dotenv').config()

// Import routes
const postsRoutes = require('./src/routes/posts')
const projectsRoutes = require('./src/routes/projects')
const commentsRoutes = require('./src/routes/comments')
const likesRoutes = require('./src/routes/likes')
const uploadRoutes = require('./src/routes/upload')


const app = express()
const PORT = process.env.PORT || 4000

// ─────────────────────────────────────────────
// Middleware
// ─────────────────────────────────────────────
app.use(cors({
  origin: [
    'http://localhost:8000',     // Gatsby local dev
    'http://localhost:8001',     // Gatsby alternate port
    process.env.FRONTEND_URL    // Vercel production URL
  ],
  credentials: true
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// ─────────────────────────────────────────────
// Routes
// ─────────────────────────────────────────────
app.get('/', (req, res) => {
  res.send('<h1>🚀 Portfolio API is running!</h1><p>Visit <a href="/api/health">/api/health</a> for detailed status.</p>')
})

app.get('/api/health', (req, res) => {

  res.json({
    status: '✅ API is running',
    version: '1.0.0',
    author: 'Gounou Marc Daniel',
    timestamp: new Date().toISOString()
  })
})

app.use('/api/posts', postsRoutes)
app.use('/api/projects', projectsRoutes)
app.use('/api/comments', commentsRoutes)
app.use('/api/likes', likesRoutes)
app.use('/api/upload', uploadRoutes)


// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' })
})

// Global error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err)
  res.status(500).json({ error: 'Internal server error' })
})

// ─────────────────────────────────────────────
// Start Server
// ─────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 Portfolio API is running!`)
  console.log(`   Local:   http://localhost:${PORT}`)
  console.log(`   Health:  http://localhost:${PORT}/api/health\n`)
})
