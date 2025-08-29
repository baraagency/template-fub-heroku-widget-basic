//server.js
const path = require('path')
const express = require('express')
const favicon = require('express-favicon')
const https = require('https')
const http = require('http')

const port = process.env.PORT || 8080
const app = express()

// Serve static files from the React app build directory
app.use(express.static(path.join(__dirname, 'build')))

// Serve favicon
app.use(favicon(path.join(__dirname, 'build', 'favicon.ico')))

// Proxy endpoint to fetch images and avoid CORS issues
app.get('/proxy-image', async (req, res) => {
  const imageUrl = req.query.url
  
  if (!imageUrl) {
    return res.status(400).json({ error: 'Image URL parameter required' })
  }

  try {
    const url = new URL(imageUrl)
    const client = url.protocol === 'https:' ? https : http
    
    client.get(imageUrl, (imageRes) => {
      // Set CORS headers
      res.setHeader('Access-Control-Allow-Origin', '*')
      res.setHeader('Access-Control-Allow-Methods', 'GET')
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
      
      // Forward the content type
      if (imageRes.headers['content-type']) {
        res.setHeader('Content-Type', imageRes.headers['content-type'])
      }
      
      // Pipe the image data
      imageRes.pipe(res)
    }).on('error', (err) => {
      console.error('Error fetching image:', err)
      res.status(500).json({ error: 'Failed to fetch image' })
    })
  } catch (error) {
    console.error('Invalid URL:', error)
    res.status(400).json({ error: 'Invalid URL' })
  }
})

// Health check endpoint
app.get('/ping', function (req, res) {
  return res.send('pong')
})

// Handle React routing, return all requests to React app
app.get('/*', function (req, res) {
  res.sendFile(path.join(__dirname, 'build', 'index.html'))
})

app.listen(port, () => {
  console.log(`Server is running on port ${port}`)
})
