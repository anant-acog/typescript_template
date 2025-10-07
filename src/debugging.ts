function greet2(name: string) {
  const message = `Hello, ${name}!`;
  console.log(message);
  return message;
}

console.log("Start");

setTimeout(() => {
  const name = "Alice";
  const greeting = greet2(name);
  console.log("Greeting finished:", greeting);
}, 1000);

console.log("End");
