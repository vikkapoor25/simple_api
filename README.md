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

### 8. 