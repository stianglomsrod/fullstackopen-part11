const express = require('express')
const app = express()

const PORT = process.env.PORT || 5001

app.use(express.static('dist'))

app.get('/pokemon/:name', (req, res) => {
  res.sendFile('dist/index.html', { root: __dirname })
})

app.get('/version', (req, res) => {
  res.send(process.env.RENDER_GIT_COMMIT || 'local')
})

app.get('/health', (req, res) => {
  res.send('ok')
})

app.listen(PORT, () => {
  console.log(`server started on port ${PORT}`)
})
