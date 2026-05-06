// CREATING RESPONSE

const Fruit = require("../models/Fruit")

const index = async (req, res) => {
    try{ // tries to run code, if error occurs, catch it so i can do something meaningful with it
        const fruits = await Fruits.showAll()
        res.status(200).send(fruits) // must convert to json usually 
    } catch(err) {
        res.status(500).send({ error : err })
    }
}

const show = async (req, res) => {
    const name = req.params.name.toLowerCase()

    try{
        const fruit = await Fruit.show(name)
        res.status(200).send(fruit)
    } catch(err) {
        res.status(404).send({error: err})
    }
}

// Add New Fruit
const create = async (req, res) => {

    try{
        const newFruit = await Fruit.create(req.body)
        res.status(201).send(newFruit) // Why different error codes used here?
    } catch(err) {
        res.status(409).send({error: err})
    }
}

// Updating a fruit

const update = async (req, res) => {
    const name = req.params.name.toLowerCase()
    try {
        const fruit = await Fruit.show(name)
        const result = await fruit.update(req.body)
        res.status(200).send(result)
    } catch(err) {
        res.status(404).send({error: err})
    }
}

const destroy = async (req, res) => {
    const name = req.params.name.toLowerCase()
    try {
        const fruit = await Fruit.show(name)
        const result = await fruit.destroy()
        res.status(204)
    } catch(err) {
        res.status(404).send({error: err})
    }
}

module.exports = { index, show, create, update, destroy }