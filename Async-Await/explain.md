## async/await in JavaScript? 
    Async/await is a modern way of handling asynchronous operations in JavaScript.
    The async keyword makes a function return a Promise.
    The await keyword pauses the execution of the current async function until the awaited Promise settles.
    It makes asynchronous code easier to read and maintain because it looks similar to synchronous code.

## Difference between Promise and async/await? 
    Both Promise and async/await are used to handle asynchronous operations.
    Promises use methods like .then() and .catch() to handle results.
    Async/await provides cleaner syntax on top of Promises and makes asynchronous code easier to read and maintain.

## Promise example:
    User.find()
        .then((users) => {
            console.log(users);
        })
        .catch((error) => {
            console.log(error);
        });

## Async/await example: 
    async function getUsers() {
        try {
            const users = await User.find();
            console.log(users);
        } catch (error) {
            console.log(error);
        }
    }