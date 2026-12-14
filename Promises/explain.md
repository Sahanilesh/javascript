## What is a Promise in JavaScript?
# A Promise is an object in JavaScript that represents the eventual completion or failure of an asynchronous operation.


## A Promise has three states:
    1. Pending – Initial state; operation is still running.
    2. Fulfilled – Operation completed successfully.
    3. Rejected – Operation failed.


## Difference between then(), catch() and finally()? 
    Interview answer:
        - .then() handles successful Promise results.
        - .catch() handles Promise rejections.
        - .finally() executes after the Promise settles, regardless of success or failure.

## Promise chaining 
    Promise chaining allows us to execute multiple asynchronous operations sequentially by returning a value or another Promise from .then().