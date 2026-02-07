const express = require('express')
const jwtMiddleware = require('../middleware/jwtMiddleware')
const templateController = require('../controllers/template.controller')

const router = express.Router()

// router.get('/all',  templateController.getAllTemplates)
router.get('/', jwtMiddleware,  templateController.getTemplatesByOwner)
router.get('/:id', jwtMiddleware,  templateController.getTemplateById)
router.post('/', jwtMiddleware, templateController.create)
router.patch('/:id', jwtMiddleware, templateController.update)
router.delete('/:id', jwtMiddleware, templateController.destroy)


module.exports = router