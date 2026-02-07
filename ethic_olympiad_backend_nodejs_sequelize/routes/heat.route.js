const express = require('express')
const jwtMiddleware = require('../middleware/jwtMiddleware')
const heatController = require('../controllers/heat.controller')

const router = express.Router()

// router.get('/all',  heatController.getAllHeats)
router.get('/teamplate/:templateId',  heatController.getHeatsByTemplateId)
router.get('/event/:eventId',  heatController.getHeatsByEventId)
router.post('/score',  heatController.scoreTheHeat)




module.exports = router