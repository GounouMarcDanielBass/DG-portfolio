const supabase = require('../config/supabase')

const { v4: uuidv4 } = require('uuid')

exports.uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' })
    }

    const file = req.file
    const fileExt = file.originalname.split('.').pop()
    const fileName = `${uuidv4()}.${fileExt}`
    const filePath = `uploads/${fileName}`

    // Upload to Supabase Storage
    const { data, error } = await supabase.storage
      .from('portfolio-images')
      .upload(filePath, file.buffer, {
        contentType: file.mimetype,
        upsert: false
      })

    if (error) {
      console.error('Supabase storage error:', error)
      return res.status(500).json({ error: 'Failed to upload image to storage' })
    }

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from('portfolio-images')
      .getPublicUrl(filePath)

    res.status(200).json({ 
      message: 'Upload successful',
      url: publicUrl 
    })
  } catch (err) {
    console.error('CRITICAL Upload Error:', {
      message: err.message,
      stack: err.stack,
      file: req.file ? {
        name: req.file.originalname,
        size: req.file.size,
        mimetype: req.file.mimetype
      } : 'No file'
    })
    res.status(500).json({ 
      error: 'Server error during upload',
      details: err.message 
    })
  }
}

