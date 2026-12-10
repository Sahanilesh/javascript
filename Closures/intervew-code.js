function createCounter() {
  let count = 0;

  return {
    increment: function () {
      count++;
    },

    decrement: function () {
      count--;
    },

    getValue: function () {
      return count;
    }
  };
}

const counter1 = createCounter();

counter1.increment();
counter1.increment();
counter1.decrement();

console.log(counter1.getValue()); //2

const counter2 = createCounter();

counter2.increment();

console.log(counter2.getValue()); //1