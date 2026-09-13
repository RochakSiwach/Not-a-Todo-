const express = require('express')
const server = express();
const Port = 3000;

const cors = require('cors');
server.use(cors());

server.use(express.json())

const connectingMongoDb = require('./config/db')
connectingMongoDb()

const todoRoutes = require('./routes/todoRoute')

server.use(todoRoutes)

server.use((req,res)=>{
    res.send("page not found");
})

server.listen(Port, (req,res)=>{
    console.log(`http://localhost:${Port}`)
})