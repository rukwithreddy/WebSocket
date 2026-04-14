const express = require("express");
const app = express();
//we need http cant use direct express and app.listen for web sockets
const http = require("http");
const server = http.createServer(app);
//server to handle web sockets
const {Server} = require("socket.io");
const io = new Server(server);



app.use(express.urlencoded({extended:false}));
app.use(express.json({extended:false}));

const path = require("path");
app.use(express.static(path.resolve("./public")));


app.get("/",(req,res)=>{
    return res.sendFile(path.resolve("./public/home.html"));
});


//socket.io

//both client and server are called individual sockets
io.on("connection",(socket)=>{
    console.log("New user connected :",socket.id)

    socket.on("user-message",(message)=>{
        console.log(`New user message : ${message}`);
        
        io.emit("server-message",message);
    });
});







const PORT = 8000;
server.listen(PORT,()=>console.log(`Server started at port:${PORT}`));