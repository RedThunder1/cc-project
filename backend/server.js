const express = require('express')
const cors = require('cors')
const WebSocket = require('ws');
const app = express()

app.use(
  cors({origin: true}),
  express.json()
)

const socket = new WebSocket.Server({port: 8080})
socket.on('connection', (ws)=>{
  console.log('Websocket Connected')
  ws.send('asdasd')

  ws.on('close', ()=>{
    console.log('Websocket Closed')
  })
  ws.onerror = (error) => {
    console.error("WebSocket error:", error);
  };
  ws.on('message', (message) => {
    let pMessage = JSON.parse(message)
    console.log('received message ', pMessage);
    // Send the message back to the client
    console.log(socket.clients)
    socket.clients.forEach(client => {
      client.send(JSON.stringify({
        type: 'message',
        user: pMessage.user,
        time: pMessage.time,
        message: pMessage.message,
      }));
    })
  });

})

app.post('/login', (req, res) => {
  console.log('login request')
})

app.post('/createaccount', (req, res) => {
  console.log('create account request')

  //check account data if it exists

  //store data

  //respond if successful or not
  res.status(200).send({message: 'Request successful'})

})

app.listen(3000, () => {
  console.log('Server started on port 3000')
})
