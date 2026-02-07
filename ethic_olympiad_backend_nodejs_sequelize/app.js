const Sentry = require('@sentry/node')
const express = require('express')
const cors = require('cors')

const routes = require('./routes/index')

const app = express()

Sentry.init({
    dsn: "https://ac886413fb55392b4c98d2f9704dc192@o4506557160095744.ingest.sentry.io/4506557161865216",
    integrations: [],
});
  
// The request handler must be the first middleware on the app
app.use(Sentry.Handlers.requestHandler());

app.use(
    cors({
        credentials: true,
        origin: ['https://www.ethicsolympiad.online'],
        // origin: ['http://localhost:3000', 'http://localhost:3001'],
    }),
)

// app.use(cors())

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

app.get("/debug-sentry", function mainHandler(req, res) {
    throw new Error("My first Sentry error!");
});

// The error handler must be registered before any other error middleware and after all controllers
app.use(Sentry.Handlers.errorHandler());

// Optional fallthrough error handler
app.use(function onError(err, req, res, next) {
  // The error id is attached to `res.sentry` to be returned
  // and optionally displayed to the user for support.
  res.statusCode = 500;
  res.end(res.sentry + "\n");
});

module.exports = app