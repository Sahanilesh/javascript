## JavaScript is synchronous and single-threaded by default, meaning it executes one task at a time using the call stack. However, it supports asynchronous operations through mechanisms such as callbacks, promises, and async/await. The Event Loop helps coordinate asynchronous callbacks. ##


## Event Loop :- 
    The Event Loop is a mechanism in JavaScript that manages asynchronous operations. JavaScript is single-threaded and executes synchronous code using the Call Stack. Asynchronous operations are handled by the runtime environment. The Event Loop checks whether the Call Stack is empty and coordinates the execution of queued callbacks.
    It gives priority to the Microtask Queue, such as Promises, before processing the next eligible task from the Callback Queue, such as setTimeout().

## 2. Explain the working point by point
    1. Call Stack: Executes synchronous JavaScript code, one function at a time.
    2. Web APIs: The browser handles asynchronous operations like setTimeout(), DOM events and network requests.
    3. Callback Queue: Stores callbacks from timer and other task-based operations.
    4. Microtask Queue: Stores Promise callbacks such as .then(), .catch() and .finally().
    5. Event Loop: Coordinates moving callbacks into the Call Stack when it is available, processing microtasks before the next task.

