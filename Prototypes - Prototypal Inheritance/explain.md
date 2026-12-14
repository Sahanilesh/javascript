# JavaScript Interview Notes — Prototypes & Prototypal Inheritance

## 1. What is a Prototype?

**Interview answer:** A prototype is an object from which another object can inherit properties and methods. Every JavaScript object has an internal `[[Prototype]]` reference, which points to another object or `null`. When a property is not found on the current object, JavaScript searches its prototype chain.

```javascript
const user = { name: "Rahul" };
console.log(user.name);       // Rahul
console.log(user.toString()); // [object Object]
```

`toString()` is inherited from `Object.prototype`.

## 2. What is a Prototype Chain?

**Interview answer:** A prototype chain is a series of linked prototype objects. JavaScript searches the current object first, then its prototype, continuing until the property is found or the chain reaches `null`. If no property is found, normal property access returns `undefined`.

```text
child → parent → grandparent → Object.prototype → null
```

```javascript
const grandparent = { surname: "Sharma" };
const parent = Object.create(grandparent);
parent.name = "Rahul";
const child = Object.create(parent);
child.age = 25;

console.log(child.age);     // 25
console.log(child.name);    // Rahul
console.log(child.surname); // Sharma
console.log(child.salary);  // undefined
```

## 3. What is Prototypal Inheritance?

**Interview answer:** Prototypal inheritance allows one object to inherit properties and methods from another object through its prototype chain. It enables code reuse and method sharing without duplicating methods across instances.

```javascript
const parent = {
  name: "Rahul",
  greet() {
    console.log("Hello " + this.name);
  }
};
const child = Object.create(parent);
child.age = 25;
console.log(child.name); // Rahul
console.log(child.age);  // 25
child.greet();           // Hello Rahul
```

Benefits: code reuse, reduced duplication, shared methods, and generally improved memory efficiency.

## 4. What is Object.create()?

**Interview answer:** `Object.create()` creates a new object with the specified object (or `null`) as its prototype. It establishes a prototype reference rather than copying properties.

```javascript
const parent = { name: "Rahul" };
const child = Object.create(parent);
console.log(child.name); // Rahul
console.log(Object.getPrototypeOf(child) === parent); // true
parent.name = "Amit";
console.log(child.name); // Amit
```

## 5. What is Property Shadowing?

**Interview answer:** Property shadowing occurs when an object has an own property with the same name as an inherited property. JavaScript prioritizes the own property during lookup.

```javascript
const parent = { name: "Rahul" };
const child = Object.create(parent);
child.name = "Amit";
console.log(child.name);  // Amit
console.log(parent.name); // Rahul
```

In this example, assignment creates an own property without modifying the parent's writable data property. Inherited setters or non-writable properties can behave differently.

## 6. Own vs Inherited Properties

**Interview answer:** Own properties are directly defined on an object. Inherited properties are accessed through its prototype chain. `Object.hasOwn()` checks only own properties, while `in` checks both own and inherited properties.

```javascript
const parent = { salary: 50000 };
const child = Object.create(parent);
child.name = "Amit";
console.log(child.salary);                  // 50000
console.log(Object.hasOwn(child, "salary")); // false
console.log(Object.hasOwn(child, "name"));   // true
console.log("salary" in child);              // true
```

| Method | Own | Inherited |
|---|---|---|
| Object.hasOwn() | Yes | No |
| hasOwnProperty() | Yes | No |
| in operator | Yes | Yes |
| Normal property access | Yes | Yes |

**Remember:** Accessing a property and owning a property are different things.

## 7. What happens when we delete a property?

`delete` removes an object's own configurable property, not a property on its prototype. Removing a shadowing property can expose the inherited property again.

```javascript
const parent = { salary: 50000 };
const child = Object.create(parent);
child.salary = 80000;
console.log(child.salary); // 80000
console.log(Object.hasOwn(child, "salary")); // true
delete child.salary;
console.log(child.salary); // 50000
console.log(Object.hasOwn(child, "salary")); // false
console.log(parent.salary); // 50000
```

## 8. What is a Constructor Function?

**Interview answer:** A constructor function is a constructable function used with `new` to create and initialize objects with a similar structure. Instances can have separate data and share methods through the constructor's prototype.

```javascript
function Employee(name, salary) {
  this.name = name;
  this.salary = salary;
}
const emp1 = new Employee("Rahul", 50000);
const emp2 = new Employee("Amit", 80000);
console.log(emp1.name); // Rahul
console.log(emp2.salary); // 80000
console.log(emp1 === emp2); // false
```

## 9. How does the new keyword work internally?

**Interview answer:** For a typical constructor function, `new` performs four steps:

1. Creates a new object.
2. Links it to the constructor's `prototype` object (or uses the default object prototype if that property is not an object).
3. Executes the constructor with `this` referring to the new object.
4. Returns the new object unless the constructor explicitly returns another object.

## 10. Why define methods on the prototype?

**Interview answer:** Prototype methods allow multiple instances to share the same function reference rather than creating a new function for every instance. This reduces unnecessary function creation and generally improves memory efficiency.

### Method inside constructor

```javascript
function User(name) {
  this.name = name;
  this.greet = function () {
    console.log(this.name);
  };
}
const user1 = new User("Rahul");
const user2 = new User("Amit");
console.log(user1.greet === user2.greet); // false
```

### Method on prototype

```javascript
function User(name) {
  this.name = name;
}
User.prototype.greet = function () {
  console.log(this.name);
};
const user1 = new User("Rahul");
const user2 = new User("Amit");
user1.greet(); // Rahul
user2.greet(); // Amit
console.log(user1.greet === user2.greet); // true
```

The function is shared, but `this` depends on how it is called.

| Feature | Inside constructor | On prototype |
|---|---|---|
| Function creation | Per instance | Once |
| Function reference | Different | Shared |
| Memory usage | Generally higher | Generally lower |
| Own method | Yes | No |
| Inherited method | No | Yes |

## 11. prototype vs __proto__

**Interview answer:** `prototype` is a property of constructor functions that typically determines the prototype of newly created instances. `__proto__` is a legacy accessor for an object's internal prototype. Prefer `Object.getPrototypeOf()` in modern JavaScript.

```javascript
function User(name) {
  this.name = name;
}
const user1 = new User("Rahul");
const user2 = new User("Amit");
console.log(user1.prototype); // undefined
console.log(user1.__proto__ === User.prototype); // true
console.log(user1.__proto__ === user2.__proto__); // true
console.log(Object.getPrototypeOf(user1) === User.prototype); // true
```

```text
User.prototype ──────────────┐
user1.[[Prototype]] ─────────┼──→ Shared prototype object
user2.[[Prototype]] ─────────┘
```

| Feature | prototype | __proto__ |
|---|---|---|
| Purpose | Defines prototype for new instances | Accesses current prototype |
| Example | User.prototype | user1.__proto__ |
| Usage | Method sharing | Inspecting prototype links |
| Modern alternative | Not required | Object.getPrototypeOf() |

## 12. Scenario-based interview question (STAR)

**Question:** Suppose you create thousands of employee objects, each requiring a method to calculate annual salary. How would you optimize memory usage?

- **Situation:** An application needs thousands of employee objects with common salary calculation functionality.
- **Task:** Implement reusable functionality without duplicating functions.
- **Action:** Define the common method on the constructor's prototype instead of inside the constructor.
- **Result:** Instances share one function reference, reducing unnecessary function creation and improving maintainability.

```javascript
function Employee(name, salary) {
  this.name = name;
  this.salary = salary;
}
Employee.prototype.getAnnualSalary = function () {
  return this.salary * 12;
};
const emp1 = new Employee("Rahul", 50000);
const emp2 = new Employee("Amit", 80000);
console.log(emp1.getAnnualSalary()); // 600000
console.log(emp2.getAnnualSalary()); // 960000
console.log(emp1.getAnnualSalary === emp2.getAnnualSalary); // true
```

This is a hypothetical scenario, not a claim of actual work experience.

## Quick Revision Cheat Sheet

| Concept | Key takeaway |
|---|---|
| Prototype | Object used for inherited property lookup |
| Prototype chain | Chain of linked prototype objects |
| Prototypal inheritance | Inheritance through prototype links |
| Object.create() | Creates an object with a specified prototype |
| Property shadowing | Own property takes priority |
| Object.hasOwn() | Checks only own properties |
| in | Checks own and inherited properties |
| delete | Removes an own configurable property |
| Constructor function | Creates and initializes instances with new |
| new | Creates an object and establishes its prototype |
| prototype | Typically defines inheritance for new instances |
| __proto__ | Legacy prototype accessor |
| Object.getPrototypeOf() | Recommended prototype inspection method |

## Interview Preparation Checklist

- [ ] Explain prototypes.
- [ ] Explain the prototype chain.
- [ ] Explain prototypal inheritance with an example.
- [ ] Explain Object.create().
- [ ] Explain property shadowing.
- [ ] Explain own vs inherited properties.
- [ ] Explain Object.hasOwn() vs in.
- [ ] Explain constructor functions.
- [ ] Explain how new works internally.
- [ ] Explain prototype vs __proto__.
- [ ] Explain prototype method sharing and memory efficiency.
- [ ] Explain what happens after deleting a shadowing property.

**Next lesson:** ES6 classes, constructor(), extends, super(), method overriding, static methods and encapsulation.
