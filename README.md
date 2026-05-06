### 1. Begin typing `npm init -y` in console

`npm init` Vs `npm init -y`

`npm init`: normally creates a package.json file, but askes name version etc.

`npm init -y`: no further prompts or questioning just creates the package.json file

### 2. Setup a git repo `git init` 

### 3. Setup a git ignore `.

This prevents some files from being uploaded to the remote repo from your local repo e.g. access keys, password etc.

NOTE: There's a colelction of useful gitignore templates on GitHub

gitignore containes a list of file and folder names. It basically says under no circumstandces should git upload the mentioned file or folder names included in the gitgnore.

NOTE: Consider commiting git ignore as the first commit. I did commit here.

### 4. Create file `index.js`

Node runs the programme

The Entry point is the first file run

Run with `node index.js`

### 5. Create a demon

demon: a process that runs continuously in the background of the system (a background file)

`npm install -D nodemon` makes it a dev dependency

We now have a dev dependency in `package.json file:

```
"devDependencies": {
    "nodemon": "^3.1.14
}
```
### 6. create a script called dev and start

  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1",
    "dev": "nodemon index.js",
    "start": "node index.js"
  }

This enables us to just put `dev` or `start` in the terminal to run `nodemon index.js` or `node index.js`

This is automation

### 7. `npm run dev` in console

Shorthand for `npm run nodemon index.js` (uses scripting)

This continuously runs it in the background.

If I changed the js from console.log("Hello") to console.log("Hello World"), it changes the output in terminal without having to rerun 

When you notice a change in the file stop run file then run again

Runs everything once, when it detects a chnage it runs again

This allows API to always be available.

### 8. `npm install express`

Express allows us to:
- Get some data
- convert to json
- get http request
- respond the http request

### 9. Start Using express and editing JS

Start making changes to JS now

port computer has access to send data in and out. some ports are public some private. tell them port to receive info.

```
const express = require("express") // 
const app = express() // Actually creates the express application
const port = 3000 // Where we will receive the data

// When a client makes http request to '/' this is what i want you to do
app.get('/', (req, res) => {
    res.send('Hello World')
}) 

// Runs our API, listens on port 3000 and tells us when someone makes a get request on '/', it will send back the below
app.listen(port, () => {
    console.log(`Simple api listening on port ${port}`)
})
```
After running dev you get `Simple api listening on port 3000`

### Get `http://localhost:3000/` search in web bar

books/1 -> request parameter
books?number=1 -> request query

## HTTPie to POST

Paste http://localhost:3000/fruits/ into search bar on httpie and select POST next to it

Select body and ensure json and text format

Input new fruit:

```
{
"genus": "Cucumis",
"name": "Cantaloupe",
"family": "Cucurbits",
"order": "Rosales",
"nutritions": {
      "carbohydrates": 18,
      "protein": 0,
      "fat": 0,
      "calories": 81,
      "sugar": 18
 }
}
```
## HTTPie to Patch


