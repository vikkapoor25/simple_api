// REPRESENTING DATA    

// 1. Get json fruits data
const fruits = require("../fruits.json")

// 2. Declare Class (blueprint for fruits)
class Fruit {
    constructor(fruit) {
        this.genus = fruit.genus,  // converting js into js is usually not done, usually work from a data warehouse, not json file
        this.name = fruit.name,
        this.id = fruit.id,
        this.family = fruit.family,
        this.order = fruit.order,
        this.nutritions = fruit.nutritions
    }

    static showAll() {
        // create a loop
        // for each fruit in json file, create a fruit object
        // create a collection of fruit objects
        // return the collection

        // functional programming
        // mapping and filtering
            return fruits.map(f => new Fruit(f))    
    }

// Searches Fruit e.g. http://localhost:3000/fruits/apple
    static show(name) {
        // Converts fruit input toLowerCase() lower case
        const fruit = fruits.find((fruit) => fruit.name.toLowerCase() == name)
        // checks whether fruit is null or not
        if (fruit) {
            return new Fruit(fruit)
        } else {
            throw "The fruit doesn't exist" // "Don't know the most reasonable action toLowerCase() do with the code (null result because nothing in database)"
        }
    }

// Creates a new fruit e.g. http://localhost:3000/fruits/
    static create(data) {
        const newFruit = data
        const fruit = fruits.find((fruit) => fruit.name.toLowerCase() == data.name.toLowerCase())
        if (fruit) {
            throw "The fruit already exists"
        } else {
        newFruit.id = fruits.length + 1 // Creates newest id
        fruits.push(newFruit)

        return new Fruit(newFruit)
        }
    }

    update(data) {
        const updatedFruit = fruits.find(fruit => fruit.name.toLowerCase() === this.name.toLowerCase())

        if (updatedFruit) {
            updatedFruit.name = data.name
            updatedFruit.family = data.family
            return new Fruit(updatedFruit)
        } else{
            throw "Fruit not found"
        }
    }

    destroy() {
        const deletedFruit = fruits.find(fruit => fruit.name.toLowerCase() === this.name.toLowerCase())

        if (deletedFruit) {
            const index = fruits.indexOf(deletedFruit)//search for fruit index
            fruits.splice(index, 1) // Splices elements
        } else{
            throw "Fruit not found"
        }
    }

}

module.exports = Fruit;