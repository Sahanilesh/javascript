class User {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    console.log("Hello " + this.name);
  }
}

const user1 = new User("Rahul", 25);

user1.greet(); // Hello Rahul

class Employee {
  constructor(name, salary) {
    this.name = name;
    this.salary = salary;
  }

  getSalary() {
    return this.salary;
  }
}

const emp1 = new Employee("Rahul", 50000);
const emp2 = new Employee("Amit", 80000);

console.log(emp1.getSalary()); // 50000
console.log(emp2.getSalary()); // 80000