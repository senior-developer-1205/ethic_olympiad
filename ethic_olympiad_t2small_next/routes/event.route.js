const express = require('express')
const jwtMiddleware = require('../middleware/jwtMiddleware')
const eventController = require('../controllers/event.controller')

const router = express.Router()

router.get('/all', eventController.getAllEvents)
router.get('/', jwtMiddleware,  eventController.getEventsByTemplateId)
router.get('/:id',  eventController.getEventById)
router.get('/:eventId/heats',  eventController.getEventAndHeatsByEventId)
router.get('/:eventId/export',  eventController.exportEventById)
router.post('/', jwtMiddleware, eventController.create)
router.patch('/:id', jwtMiddleware, eventController.update)
router.patch('/:id/state', eventController.updateResultStateByEvent)
router.patch('/:id/reset', eventController.resetEventById)
router.delete('/:id', jwtMiddleware, eventController.destroy)



module.exports = router