const express = require('express')
const path = require("path");

const app = express()
const PORT = 3000;

let data = "Initial Data"

app.get("/",(req, res)=>{
    res.sendFile(path.join(__dirname, "index.html"))
})

app.get("/getData", (req, res)=>{
    res.send({data})
})

app.get("/updateData", (req, res)=>{
    data = "Updated Data"
    res.send({data})
})

app.listen(PORT, ()=>console.log(`Express server running on ${PORT}`))