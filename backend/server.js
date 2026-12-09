require('dotenv').config();
const express = require('express')
const cors = require('cors')
const WebSocket = require('ws');
const mysql = require('mysql2/promise');

const app = express()

app.use(
  cors({origin: true}),
  express.json()
)

let conn;
(async () => {
  conn = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    ssl: { rejectUnauthorized: false, ca: require('fs').readFileSync('./global-bundle.pem') }
  });
})().catch(console.error);


const socket = new WebSocket.Server({port: 8080})
socket.on('connection', (ws)=>{
  console.log('Websocket Connected')

  ws.on('close', ()=>{
    console.log('Websocket Closed')
  })
  ws.onerror = (error) => {
    console.error("WebSocket error:", error);
  };
  ws.on('message', async (message) => {
    let pMessage = JSON.parse(message)
    console.log('Received message ', pMessage);
    //Save to DB
    const result = await conn.execute('INSERT INTO messages (user_id, time, message) VALUES (?, NOW(), ?)', [pMessage.user.uuid, message])
    console.log('Ssave msg', result);
    // Send the message back to the client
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
  console.log('Login Request')
})

app.post('/createaccount', (req, res) => {
  console.log('Create Account Request')

  //check account data if it exists

  //store data

  //respond if successful or not
  res.status(200).send({message: 'Request successful'})

})

app.listen(3000, () => {
  console.log('Server started on port 3000')
})
