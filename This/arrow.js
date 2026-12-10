const user = {
  name: "Nilesh",

  sayName() {
    const inner = () => {
      console.log(this.name);
    };

    inner();
  }
};

user.sayName(); // Nilesh