function outer() {
  let count = 0;

  function inner() {
    count++;
    console.log(count);
  }

  return inner;
}

const counter = outer();

counter(); // 1
counter(); // 2
counter(); // 3

// What happened here?
// 1. outer() executes.
// 2. count is initialized to 0.
// 3. inner is returned.
// 4. outer() finishes execution.
// 5. But inner() still remembers count.
// 6. Every time we call counter(), the same variable gets updated. 