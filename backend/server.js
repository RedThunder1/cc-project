import 'dotenv/config';
import mysql from 'mysql2/promise';
import express from 'express';
import cors from 'cors';
import { WebSocketServer } from 'ws';
import fs from 'fs';


const app = express();

app.use(
  cors({origin: true}),
  express.json()
)

const conn = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    ssl: { rejectUnauthorized: false, ca: fs.readFileSync('./global-bundle.pem') }
});


const socket = new WebSocketServer({port: 8080});
socket.on('connection', (ws)=>{
  console.log('Websocket Connected')

  ws.on('close', ()=>{
    console.log('Websocket Closed')
  });

  ws.onerror = (error) => {
    console.error("WebSocket error:", error);
  };

  ws.on('message', async (message) => {
    let pMessage = JSON.parse(message)
    switch (pMessage.type) {
      case 'message':
        //Save to DB
        await conn.execute('INSERT INTO messages (name, user_id, time, message) VALUES (?, ?, NOW(), ?)', [pMessage.name, pMessage.uuid, message])
        // Send the message back to the client
        socket.clients.forEach(client => {
          client.send(JSON.stringify({
            type: 'message',
            user: pMessage.name,
            time: pMessage.time,
            message: pMessage.message,
          }));
        });
        break;

      case 'request':
        const [results] = await conn.execute('SELECT * FROM messages')
        ws.send(JSON.stringify({
          type: 'request',
          data: results
        }));
    }
  });

})

app.post('/', (req, res) => {
  res.send('Connected!')
});

app.post('/login', async (req, res) => {
  console.log('Login Request')

  try {
    const [rows] = await conn.execute('SELECT * FROM users WHERE name = ? AND password = ?', [req.body.identifier, req.body.password]);

    if (rows.length > 0) {
      console.log('Logging in!', rows[0]);
      const user = rows[0];
      res.status(200).send({uuid: user.uuid, name: user.name, email: user.email, password: user.password});
      return;
    }
    console.log('No Account Found');
    res.status(400).send({message: 'No Account Found', error: 'not found'});
  } catch (error) {
    console.log('Error logging in!', error)
    res.status(400).send({message: 'There was an error logging in!', error: 'error'});
  }
})

app.post('/createaccount', async (req, res) => {
  console.log('Create Account Request', req.body.name, req.body.email, req.body.password)

  try {
    const uuid = crypto.randomUUID();
    await conn.execute('INSERT INTO users VALUES (?, ?, ?, ?)', [uuid, req.body.name, req.body.email, req.body.password]);
    console.log('Account created!', uuid, req.body.name, req.body.email, req.body.password);
    res.status(200).send({uuid: uuid, name: req.body.name, email: req.body.email, password: req.body.password});
  } catch (error) {
    if (error.sqlState === '23000') {
      console.log('Username already exists!');
      res.status(400).send({message: 'Username already exists', error: 'username'})
      return;
    }
    console.log('Error!', error);
    res.status(400).send({message: 'Error creating account', error: 'error'})
  }
})

app.listen(3000, () => {
  console.log('Server started on port 3000')
})
