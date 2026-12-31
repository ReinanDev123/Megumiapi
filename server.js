const express = require('express')
const config = require('./config')
const api = require('./routes/api')
const app = express()

app.use(express.static('public'))
app.use('/api', api)
app.listen(config.porta, () => console.log(config.nome + ' em http://localhost:' + config.porta))
