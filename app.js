// How to run the programme

const express = require('express')
const cors = require('cors')
const app = express()
const fruits = require("./routes/fruits")


app.get('/', (req, res) => {
    res.send("Hello from the fruits api")
})

app.use(cors())

app.use(express.json()) // ensures received body is converted to json

// sends it back to router
app.use('/fruits', fruits)

module.exports = app