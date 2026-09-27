require("dotenv").config();
const express = require('express')
const server = express();
const Port = process.env.PORT || 3000;
const cookieParser = require("cookie-parser")

const cors = require('cors');
server.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

server.use(express.json())

const connectingMongoDb = require('./config/db');
connectingMongoDb()

server.use(cookieParser());

const todoRoutes = require('./routes/todoRoute');
const authRoute = require('./routes/authRoute');

server.use(todoRoutes)
server.use(authRoute)

server.use((req,res)=>{
    res.send("page not found");
})

server.listen(Port, (req,res)=>{
    console.log(`http://localhost:${Port}`);
    console.log(process.env.JWT_SECRET)
})