const express = require('express')
const authController = require('../controllers/auth.controller')
const jwtMiddleware = require('../middleware/jwtMiddleware')

const router = express.Router()

router.post('/register', authController.register)
router.post('/login', authController.login)
router.post('/login/event/:id', authController.loginEvent)
router.post('/login/event/admin/:id', authController.loginEventAsAdmin)
router.get('/user', jwtMiddleware,  authController.getUser)
router.get('/user/event/:eventId', jwtMiddleware, authController.getJudgeAdmin)

router.get('/test', (req, res) => res.json('My API is working!'))


module.exports = router