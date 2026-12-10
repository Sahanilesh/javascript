function greetUser(name) {
  setTimeout(() => {
    console.log(`Hello ${name}`);
  }, 1000);
}

greetUser("Nilesh");


//  Even after the outer function finishes execution, the callback can still access the variables 
// from its outer lexical scope because JavaScript closures preserve access to those variables.