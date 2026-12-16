# Lesson 6 — ES6 Classes & Inheritance

JavaScript / MERN / Full-Stack Developer interview revision notes.

## 1. What is a class?
A class is a template for creating objects with predefined properties and methods. ES6 classes provide structured syntax over JavaScript's prototype-based inheritance.

```js
class Employee {
  constructor(name, salary) {
    this.name = name;
    this.salary = salary;
  }
  getSalary() { return this.salary; }
}
const emp = new Employee('Rahul', 50000);
console.log(emp.getSalary()); // 50000
```

## 2. Are classes syntactic sugar?
Primarily yes: regular instance methods are stored on the prototype. Classes also enforce strict mode, require `new`, and impose rules on derived constructors.

```js
function User(name) { this.name = name; }
User.prototype.greet = function () { return this.name; };
// Equivalent basic class pattern:
class Member {
  constructor(name) { this.name = name; }
  greet() { return this.name; }
}
```

## 3. What is a constructor?
A special class method executed when an instance is created with `new`. It initializes instance properties. A class can have only one explicit constructor.

## 4. How does new work?
For an ordinary base constructor, JavaScript creates an object, links it to the constructor's prototype, invokes the constructor with that object as `this`, and returns it unless the constructor explicitly returns another object.

## 5. Where are class methods stored?
Regular instance methods are stored on the prototype and shared across instances.

```js
class User {
  constructor(name) { this.name = name; }
  greet() { return this.name; }
}
const a = new User('Rahul');
const b = new User('Amit');
console.log(a.greet === b.greet); // true
console.log(Object.hasOwn(a, 'greet')); // false
console.log(Object.hasOwn(a, 'name')); // true
console.log(Object.getPrototypeOf(a) === User.prototype); // true
```

## 6. What is inheritance?
Inheritance allows a child class to reuse parent behavior using `extends`. Parent constructors can initialize instance properties, and methods are inherited through the prototype chain.

```js
class User { login() { return 'Logged in'; } }
class Admin extends User { deleteUser() { return 'Deleted'; } }
const admin = new Admin();
console.log(admin.login()); // Logged in
```

Chain: admin → Admin.prototype → User.prototype → Object.prototype → null.

## 7. What is super()?
`super()` invokes the parent constructor and initializes `this` in a derived constructor.

```js
class Employee {
  constructor(name) { this.name = name; }
}
class Manager extends Employee {
  constructor(name, department) {
    super(name);
    this.department = department;
  }
}
const manager = new Manager('Rahul', 'IT');
console.log(manager.name, manager.department); // Rahul IT
```

## 8. What happens when this is accessed before super()?
A ReferenceError occurs because `this` is not initialized in the derived constructor.

```js
class Parent {}
class Child extends Parent {
  constructor() {
    this.name = 'Rahul'; // ReferenceError when instantiated
    super();
  }
}
```

## 9. What is method overriding?
A child class provides its own implementation of a parent method. Property lookup finds the child method first. This is an example of polymorphism.

```js
class Animal { speak() { return 'Animal speaks'; } }
class Dog extends Animal { speak() { return 'Dog barks'; } }
console.log(new Dog().speak()); // Dog barks
```

## 10. super() vs super.method()
`super()` calls the parent constructor; `super.method()` calls a parent method without initializing `this`.

```js
class User { login() { console.log('Authentication'); } }
class Admin extends User {
  login() {
    super.login();
    console.log('Permission check');
  }
}
new Admin().login(); // Authentication, then Permission check
```

## 11. What are static methods?
Static methods belong to the class rather than its instances. They are useful for utilities, factory methods and class-level operations.

```js
class Calculator { static add(a, b) { return a + b; } }
console.log(Calculator.add(10, 20)); // 30
console.log(typeof new Calculator().add); // undefined
```
Examples: `Array.isArray`, `Object.keys`, `Promise.all`, `Number.isInteger`.

## 12. What are static properties?
Class-level properties declared using `static`, useful for configuration and counters.

```js
class Employee {
  static count = 0;
  constructor() { Employee.count++; }
}
new Employee();
new Employee();
console.log(Employee.count); // 2
```

## 13. Static vs instance members?
Static members belong to the class. Instance fields belong to individual objects; regular instance methods belong to the prototype.

```js
class User {
  static count = 0;
  constructor() {
    this.count = 0;
    User.count++;
    this.count++;
  }
}
const a = new User();
const b = new User();
const c = new User();
console.log(User.count, a.count, b.count, c.count); // 3 1 1 1
a.count++;
User.count++;
console.log(User.count, a.count, b.count, c.count); // 4 2 1 1
```
Each instance has its own independent count. Updating one does not update the others.

## 14. Can static methods be inherited?
Yes, through the constructor's prototype chain.

```js
class Parent { static greet() { return 'Hello'; } }
class Child extends Parent {}
console.log(Child.greet()); // Hello
console.log(Object.getPrototypeOf(Child) === Parent); // true
```

## 15. What is encapsulation?
Encapsulation bundles data and behavior and restricts direct access to internal state. Private fields, closures and controlled public methods help maintain data integrity.

```js
class BankAccount {
  #balance = 10000;
  deposit(amount) { if (amount > 0) this.#balance += amount; }
  getBalance() { return this.#balance; }
}
const account = new BankAccount();
account.deposit(5000);
console.log(account.getBalance()); // 15000
```

## 16. What are private fields?
Fields declared with `#` are accessible directly only within their declaring class's lexical scope. Outside access using `obj.#field` is a SyntaxError. Reading a nonexistent public property `obj.field` returns undefined.

## 17. Public vs private fields?
| Feature | Public | Private |
|---|---|---|
| Syntax | `salary` | `#salary` |
| Direct external access | Yes | No |
| Direct child-class access | Yes | No |
| Ordinary property | Yes | No |

## 18. Can a child access parent private fields?
Not directly. It can use inherited public methods or getters that access the parent's private fields.

```js
class Parent {
  #salary = 50000;
  getSalary() { return this.#salary; }
}
class Child extends Parent {}
console.log(new Child().getSalary()); // 50000
```

## 19. What are getters and setters?
Accessor methods invoked automatically when reading or assigning a property. Getters retrieve values; setters can validate updates.

```js
class Employee {
  #salary = 50000;
  get salary() { return this.#salary; }
  set salary(value) { if (value > 0) this.#salary = value; }
}
const emp = new Employee();
emp.salary = 80000;
emp.salary = -10000;
console.log(emp.salary); // 80000
```

## 20. Getters/setters vs regular methods?
Regular methods require explicit calls (`emp.getSalary()`). Accessors use property syntax (`emp.salary`). Both can implement validation and are stored on the prototype when declared as ordinary class methods/accessors.

## 21. Object.hasOwn() vs in?
`Object.hasOwn()` checks own ordinary properties only. `in` checks own and inherited ordinary properties.

```js
class User {
  constructor(name) { this.name = name; }
  greet() { return this.name; }
}
const user = new User('Rahul');
console.log(Object.hasOwn(user, 'name')); // true
console.log(Object.hasOwn(user, 'greet')); // false
console.log('greet' in user); // true
```
Memory trick: hasOwn = meri khud ki property; in = mere object ya prototype chain mein available.

## 22. What are the four pillars of OOP?
- Encapsulation: controlled access to internal state.
- Inheritance: reuse parent behavior.
- Abstraction: expose essential functionality and hide implementation details.
- Polymorphism: same interface, different implementations.

## 23. Method overloading vs overriding?
Overloading means different signatures with the same method name. JavaScript does not support traditional signature-based overloading; use rest/default parameters or conditional logic. Overriding means a child class customizes an inherited method.

```js
class Calculator {
  add(...numbers) { return numbers.reduce((sum, n) => sum + n, 0); }
}
console.log(new Calculator().add(10, 20, 30)); // 60
```

## 24. Abstraction vs encapsulation?
Abstraction hides implementation complexity and exposes essential functionality. Encapsulation restricts access to internal state and provides controlled interfaces.

## 25. How have you used OOP in a real project? (STAR)
Sample only — adapt to your actual experience.

- Situation: An application needed common and role-specific user functionality.
- Task: Reduce duplicate logic and improve maintainability.
- Action: Use a common user class, inheritance for specialized behavior, and method overriding for role-specific permissions.
- Result: Better separation of concerns and reusable behavior.

```js
class User {
  getPermissions() { return ['read']; }
}
class Admin extends User {
  getPermissions() {
    return [...super.getPermissions(), 'create', 'update', 'delete'];
  }
}
console.log(new Admin().getPermissions());
```
Backend authorization must still be enforced independently; classes alone do not provide application security.

## Practical revision: getters, setters and prototypes

```js
class Student {
  #marks = 50;
  get marks() { return this.#marks; }
  set marks(value) {
    if (value >= 0 && value <= 100) this.#marks = value;
  }
}
const student = new Student();
student.marks = 80;
student.marks = 120;
student.marks = 90;
console.log(student.marks); // 90
console.log(Object.hasOwn(student, 'marks')); // false
console.log('marks' in student); // true
```
The setter rejects 120. The accessor is on Student.prototype, not an own property.

## Quick revision cheat sheet
| Concept | Remember |
|---|---|
| class | Template for objects |
| constructor | Initializes instances |
| new | Creates an instance |
| this | Regular method receiver depends on invocation |
| extends | Establishes inheritance |
| super() | Calls parent constructor |
| super.method() | Calls parent method |
| static | Class-level member |
| #field | Private field |
| get / set | Property accessors |
| Object.hasOwn | Own properties only |
| in | Own and inherited properties |

## Revision priorities
- [ ] Object.hasOwn vs in
- [ ] Static vs instance properties
- [ ] Getter/setter validation and prototype lookup

Lesson 6: covered. Next lesson: Shallow Copy vs Deep Copy.
