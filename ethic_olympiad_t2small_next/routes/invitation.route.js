const express = require('express')
const jwtMiddleware = require('../middleware/jwtMiddleware')
const invitationController = require('../controllers/invitation.controller.js')

const router = express.Router()

// router.get('/all',  invitationController.getAllInvitations)
router.get('/', jwtMiddleware,  invitationController.getInvitationsByOwner)
router.post('/', jwtMiddleware, invitationController.create)
router.patch('/:id', jwtMiddleware, invitationController.update)
router.delete('/:id', jwtMiddleware, invitationController.destroy)


module.exports = router