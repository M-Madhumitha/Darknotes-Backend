const express = require("express")
const app = express()
const cors = require("cors")
const mongoose = require('mongoose');
const bodyParser = require('body-parser')


app.use(bodyParser.json());
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use("", require("./server/route/route"))

mongoose.connect("mongodb+srv://dbone:dbone@cluster0.m9rkkan.mongodb.net/darknotesdb", {}).then(()=>{
    console.log("db connected");
    
})


app.listen(10000)