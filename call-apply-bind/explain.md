## 1. call()
## Definition: call() is a method used to explicitly set the value of this and immediately execute a function.

# Points to remember:
1. Executes the function immediately.
2. Sets this to the object we provide.
3. Passes arguments individually, separated by commas.

## 2. apply()
## Definition: apply() works like call(). It explicitly sets this and immediately executes the function, but accepts arguments as an array.

# Points to remember:
1. Executes the function immediately.
2. Sets this to the provided object.
3. Passes arguments as an array.

## 3. bind()
## Definition: bind() creates and returns a new function with a permanently bound this value. It does not execute the function immediately.

# Points to remember:
1. Returns a new function.
2. Sets this to the provided object.
3. Arguments are passed individually.
4. We execute the returned function whenever needed.
5. Subsequent call() or apply() cannot override its bound this.