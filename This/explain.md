## What is this?
# In JavaScript, this refers to the execution context of a function. Its value depends on how the function is called, not where it is defined.



## Interview Answers
# "this is a keyword in JavaScript that refers to the object associated with the function call. Its value depends on how a function is called, not where the function is defined."



## 1. Regular Functions
1. Regular functions have their own this context.
2. The value of this depends on how the function is called.
3. When called as an object method, this refers to that object.
4. When called as a normal function:
   - In strict mode / ES modules, this is undefined.
   - In non-strict browser scripts, this refers to the global object (window).
5. We can explicitly control this using call(), apply(), and bind().#


## 2. Arrow Functions
1. Arrow functions do not have their own this.
2. They inherit this from their surrounding lexical scope.
3. Their this value cannot be changed using call(), apply(), or bind().
4. They are useful in callbacks when we want to preserve the surrounding this.
5. They are generally not suitable as object methods when we need this to refer to that object. 
