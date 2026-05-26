const express = require('express')
require('dotenv').config()
const apiRoute = require('./routes/pkgRoute')
const app = express()

const port = process.env.PORT || 5003

//middelware 
app.use(express.json())


app.get('/', (req,res)=>{
    res.send("server is started....")
})

app.use('/', apiRoute)





app.listen(port, ()=>{
    console.log(`server running on htpp:localhost:${port}`)
})




