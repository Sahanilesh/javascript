// Using call method
const user = {
  name: "Nilesh"
};

function greet(city, country) {
  console.log(`${this.name} from ${city}, ${country}`);
}

greet.call(user, "Mumbai", "India");

// Using apply method
const user2  = {
  name: "Nilesh"
};

function greet(city, country) {
  console.log(`${this.name} from ${city}, ${country}`);
}

greet.apply(user2, ["Mumbai", "India"]);

// Using bind method
const user3  = {
  name: "Nilesh"
};

function greet(city, country) {
  console.log(`${this.name} from ${city}, ${country}`);
}

const newGreet = greet.bind(user3, "Mumbai", "India");

newGreet();