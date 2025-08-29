//server.js
const path = require('path')

const express = require('express')
const favicon = require('express-favicon')
const port = process.env.PORT || 8080
const app = express()

// Serve static files from the React app build directory
app.use(express.static(path.join(__dirname, 'build')))

// Serve favicon
app.use(favicon(path.join(__dirname, 'build', 'favicon.ico')))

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
