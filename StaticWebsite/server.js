const express = require('express')
require('dotenv').config()

const app = express()

const port = process.env.PORT || 3000

app.get('/', (req,res)=>{
    res.send("I am server")
})

app.use(express.static('public'))


app.listen(port,()=>{
    console.log(`server started on http://localhost:${port}`)
})  