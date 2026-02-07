const express = require('express')
const cors = require('cors')

const routes = require('./routes/index')

const app = express()

// app.use(
//     cors({
//         credentials: true,
//         origin: '*',
//         // origin: ['http://localhost:3000', 'http://localhost:3001'],
//     }),
// )

app.use(cors())

app.use(express.json())

app.use('/public', express.static('public'))

app.use('/api/auth', routes.auth)
app.use('/api/template', routes.template)
app.use('/api/case', routes.case)
app.use('/api/heat', routes.heat)
app.use('/api/round', routes.round)
app.use('/api/event', routes.event)
app.use('/api/user', routes.user)
app.use('/api/invitation', routes.invitation)

app.get('/', function(req, res, next) {
    res.render('index', { title: 'tol-node-public' });
});


module.exports = app