const express = require("express");
const app = express();
const Port = 3030;
const mongoUrl ="mongodb://127.0.0.1:27017/urlShortner"
const {connectMongoDB} = require("./connection/connection");
const mongoose = require("mongoose")
const urlModel = require("./model/urlShortner")

// this file is comming from router folder
const urlRouter = require("./router/urlShortner");




connectMongoDB(mongoUrl)
.then(
    ()=>console.log("MongoDB Connected")
)
.catch(
    ()=>console.log("MongoDB Err")
)

// middleware: this help in taking raw data
app.use(express.json())



// Redirect to link 
app.use("/", urlRouter)
app.listen(Port, ()=>{
    console.log("Server Established");
})