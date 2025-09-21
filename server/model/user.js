const mongoose = require("mongoose")


const objectype = new mongoose.Schema({
    email : {type:  String, unique: true},
    password : String,
})

module.exports = mongoose.model("users", objectype)