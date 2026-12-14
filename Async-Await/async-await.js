async function getData() {
  console.log("Start");

  const result = await Promise.resolve("Data received");

  console.log(result);
  console.log("End");
}

getData();

console.log("Outside");