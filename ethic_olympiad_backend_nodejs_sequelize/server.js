require('dotenv').config()
process.env.TZ = 'Europe/London'
const http = require('http')
const app = require('./app')
// const db = require('./config/db');
const port = process.env.PORT || 8000

const server = http.createServer(app)

const io = require('socket.io')(server, {
    cors: {origin: '*'}
})
io.on('connection', (socket) => {
  console.log('Client connected');

  socket.on('disconnect', () => {
    console.log('Client disconnected');
  });

  socket.on('data', (data) => {  
    io.emit('data', data);
  })

});

server.listen(port, function (error) {
    if (error) {
        console.log('Server start failed :(', error)
    } else {
        console.log(`Server listening on port ${port}...`)
    }
})