const express = require('express')
const router = express.Router()
const config = require('../config')
const inicio = Date.now()
let requisicoes = 0

router.use((req, res, next) => { requisicoes++; next() })

router.get('/status', (req, res) => res.json({
  online: true, api: config.nome, versao: config.versao,
  uptime: Math.floor((Date.now() - inicio) / 1000), requisicoes
}))
router.get('/validar', (req, res) => res.json({ valida: req.query.key === config.key }))
router.get('/comandos', (req, res) => res.json({ comandos: ['menu','rpg','perfil','casa','aventura','minerar','pescar'] }))
router.get('/*splat', (req, res) => res.json({ ok: true, rota: req.path, query: req.query, aviso: 'Rota criada, falta ligar a função' }))

module.exports = router
