const fetchData = new Promise((resolve, reject) => {
  const success = true;

  if (success) {
    resolve("Data fetched successfully");
  } else {
    reject("Something went wrong");
  }
});

fetchData
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error);
  });