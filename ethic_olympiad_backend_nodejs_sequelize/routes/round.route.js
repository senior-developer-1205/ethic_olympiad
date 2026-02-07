const express = require('express')
const jwtMiddleware = require('../middleware/jwtMiddleware')
const roundController = require('../controllers/round.controller')

const router = express.Router()

router.get('/',  roundController.getRoundByEventAndHeat)
router.patch('/:id',  roundController.update)


module.exports = router