// 01
// Examples
console.log(100_000); // 100000
console.log(100000); // 100000
console.log(5e4 + 5e4); // 100000

// Your Solutions
console.log(10_00_00); // 100000
console.log(5e5 - 4e5); // 100000
console.log(10 ** 5); // 100000
console.log(2 * 5e4); // 100000
console.log(2e4 + 8e4); // 100000
console.log(100000.0); // 100000
console.log(100 ** 2.5); // 100000
console.log(5e2 * 2e2); // 100000
console.log(5e5 / 5); // 100000
console.log(5 * 2e4); // 100000

//02
console.log(-(Number.MIN_SAFE_INTEGER)); // 9007199254740991

//03
console.log((Number.MAX_SAFE_INTEGER).toString().length); // 16

//04
let myVar = "100.56789 Views";

console.log(parseInt(myVar)); // 100
console.log(Number(parseFloat(myVar).toFixed(2))); // 100.57

//05
let num = 10;

console.log(Number.isInteger(num) + Number.isInteger(num)); // 2

//06
let flt = 10.4;

console.log(Math.round(flt)); // 10
console.log(Math.floor(flt)); // 10
console.log(Math.trunc(flt)); // 10
console.log(parseInt(flt)); // 10
console.log(+(parseFloat(flt).toFixed(0))); // 10

//07
console.log(Math.floor(Math.random()*5)); // 0 || 1 || 2 || 3 || 4