const express = require('express')
const jwtMiddleware = require('../middleware/jwtMiddleware.js')
const userController = require('../controllers/user.controller.js')

const router = express.Router()

router.get('/', jwtMiddleware, userController.getAllUsers)
router.patch('/:id', jwtMiddleware, userController.update)
router.delete('/:id', jwtMiddleware, userController.destroy)


module.exports = router