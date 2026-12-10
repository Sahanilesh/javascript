const person = {
  name: "Nilesh",

  sayName: function () {
    console.log(this.name);
  }
};

person.sayName();

// Why?
// 1. person is an object.
// 2. sayName() is called using person.
// 3. Therefore, this refers to person.
// 4. this.name returns "Nilesh".

