const express = require("express")
const router = express.Router()
const notesModel = require("../model/notes")
const userModel = require("../model/user")
const { default: mongoose } = require("mongoose")

router.get("/", (req, res) => {
    res.send("welcome")
})

router.post("/create", (req, res) => {
    const modeldata = new notesModel(req.body)
    modeldata.save()
    res.json("data saved successfully")
})


router.post("/auth/login", async (req, res) => {
    const { email, password } = req.body;
    const isValidUser = await userModel.findOne({
        email, password
    })
    if (!isValidUser) return res.json({ message: 'Invalid Credentials' })

    res.json(isValidUser);
})

router.post("/auth/register", async (req, res) => {
    const existingUser = await userModel.findOne({ email: req.body.email }).exec();
    if (existingUser) {
        res.json({ message: 'User with email already exists' });

    } else {
        const modeldata = new userModel(req.body)
        modeldata.save()
        res.json(modeldata)
    }
})

router.get("/read", (req, res) => {
    const userId  = req.query['userId'];
    notesModel.find({
        userId: new mongoose.Types.ObjectId(userId)
    }).then((output) => {
        res.json(output)
    })
})


router.get("/users", async (req, res) => {
    userModel.find().then((output) => {
        res.json(output)
    })
})

router.put("/edit/:id", async (req, res) => {
    await notesModel.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json("data updated successfully")
})

router.delete("/delete/:id", async (req, res) => {
    await notesModel.findByIdAndDelete(req.params.id)
    res.json("data deleted successfully")
})



module.exports = router