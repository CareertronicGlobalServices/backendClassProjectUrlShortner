const express = require("express");
const app = express();
const Port = 3030;
const mongoUrl ="mongodb://127.0.0.1:27017/urlShortner"
const {connectMongoDB} = require("./connection/connection");
const mongoose = require("mongoose")
const urlModel = require("./model/urlShortner")
const userRouter = require("./router/userRouter")



// this file is comming from router folder
const urlRouter = require("./router/urlShortner");
const url = require("./model/urlShortner");

const ejs = require("ejs") 
const path = require("path");

connectMongoDB(mongoUrl)
.then(
    ()=>console.log("MongoDB Connected")
)
.catch(
    ()=>console.log("MongoDB Err")
)

// middleware: this help in taking raw data

app.set("view engine", 'ejs')
app.set('views', path.resolve("./views"))

app.use(express.json())
app.use(express.urlencoded({extended: false}))

app.use(express.static(path.join(__dirname, "public")))


app.get("/ssr", async(req ,res)=>{
const allUrls = await urlModel.find({})    
console.log(allUrls);
res.render("pages/Home", {allUrls})
    })

// app.get("/login", async(req ,res)=>{
// const allUrls = await urlModel.find({})    
// console.log(allUrls);
// res.render("pages/login", {allUrls})
//     })

app.get("/signup", async(req ,res)=>{
res.render("SIgnup") //{allUrls})
    })

app.get("/header", async(req ,res)=>{
// const allUrls = await urlModel.find({})    
// console.log(allUrls);
res.render("partials/headers")// {allUrls})
    })

app.get("/home2", async(req ,res)=>{
    const allUrls = await urlModel.find({})    
// console.log(allUrls);
    res.render("home2", {allUrls})
    })

// Redirect to link 
app.use("/", urlRouter)
app.use("/user", userRouter)
app.listen(Port, ()=>{
    console.log("Server Established");
})