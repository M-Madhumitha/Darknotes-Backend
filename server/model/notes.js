const mongoose = require("mongoose")


const objectype = new mongoose.Schema({
    title : String,
    content : String,
    userId : mongoose.Schema.Types.ObjectId
})

module.exports = mongoose.model("notes", objectype)