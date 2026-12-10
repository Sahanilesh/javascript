const user = {
  name: "Nilesh",
  sayName() {
    console.log(this.name);
  }
};

user.sayName(); // Nilesh