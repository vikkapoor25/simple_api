// const express = require("express") // Grabs functionality to create express application
// const app = express() // Actually creates the express application
// const port = 3000 // Where we will receive the data

// // When a client makes http request to '/' this is what i want you to do
// app.get('/', (req, res) => { // express waiting for get request to '/'
//     res.send('Hello World')
// }) 

// // Runs our API, listens on port 3000 and tells us when someone makes a get request on '/', it will send back the below
// app.listen(port, () => {
//     console.log(`Simple api listening on port ${port}`)
// })

// UPDATED - Returns json instead of html (wrote in json objects)

// const express = require("express") // Grabs functionality to create express application
// const app = express() // Actually creates the express application
// const port = 3000 // Where we will receive the data

// // When a client makes http request to '/' this is what i want you to do
// app.get('/', (req, res) => { // express waiting for get request to '/'
//     res.send({"Welcome": "Hello World"}) // Returns a Json
// }) 

// // Runs our API, listens on port 3000 and tells us when someone makes a get request on '/', it will send back the below
// app.listen(port, () => {
//     console.log(`Simple api listening on port ${port}`)
// })

// UPDATED - ADDS ANOTHER ENDPOINT 

// const express = require("express") // Grabs functionality to create express application
// const app = express() // Actually creates the express application
// const port = 3000 // Where we will receive the data

// // When a client makes http request to '/' this is what i want you to do
// app.get('/', (req, res) => { // express waiting for get request to '/'
//     res.send('Hello World')
// }) 

// // When a client makes http request to '/' this is what i want you to do
// app.get('/', (req, res) => { // express waiting for get request to '/'
//     res.send('Hello World')
// }) 

// // IMPORTANT: DON'T HAVE TWO GETS HANDLING THE SAME REQUEST

// // Runs our API, listens on port 3000 and tells us when someone makes a get request on '/', it will send back the below
// app.listen(port, () => {
//     console.log(`Simple api listening on port ${port}`)
// })

// UPDATED - ADDS ANOTHER ENDPOINT 

// const express = require("express") // Grabs functionality to create express application
// const app = express() // Actually creates the express application
// const port = 3000 // Where we will receive the data

// // When a client makes http request to '/' this is what i want you to do
// app.get('/', (req, res) => { // express waiting for get request to '/'
//     res.send('Hello World')
// }) 

// app.get('/query', (req, res) => {
//     res.send(req.params) // Echoes back the query put in 
// }) 

// app.get('/param/:id', (req, res) => {
//     res.send(req.params) // Echoses back the parameters put in
// }) 

// // IMPORTANT: DON'T HAVE TWO GETS HANDLING THE SAME REQUEST

// // Runs our API, listens on port 3000 and tells us when someone makes a get request on '/', it will send back the below
// app.listen(port, () => {
//     console.log(`Simple api listening on port ${port}`)
// })

// REPURPOSE FOR FRUITS

require('dotenv').config()
const port = process.env.PORT

const app = require("./app")
// const port = 3000 // Where we will receive the data 
// Deleted port above because it's become superfluous

app.listen(port, () => {
    console.log(`Simple api listening on port ${port}`)
})