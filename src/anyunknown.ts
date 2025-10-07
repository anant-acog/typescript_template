let a: any;
a = 2
a = "hello"

console.log(a.toUpperCase())

let b: unknown;
b = 2;
b = "world";

// need to check type before using unknown variable
if(typeof b === "string"){
  console.log(b.toUpperCase())
}