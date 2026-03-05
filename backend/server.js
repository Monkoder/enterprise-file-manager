const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://127.0.0.1:27017/filemanager")

app.get("/", (req,res)=>{
res.send("File Management API running")
})

app.listen(5000)