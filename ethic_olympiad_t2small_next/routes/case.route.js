const express = require('express')
const jwtMiddleware = require('../middleware/jwtMiddleware')
const caseController = require('../controllers/case.controller')

const router = express.Router()

// router.get('/all',  caseController.getAllCases)
router.get('/', jwtMiddleware,  caseController.getCasesByOwner)
router.post('/', jwtMiddleware, caseController.create)
router.patch('/:id', jwtMiddleware, caseController.update)
router.delete('/:id', jwtMiddleware, caseController.softDelete)


module.exports = router