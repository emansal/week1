//01
console.log(10 * 20 + 15 % 3 + 190 + 10 - 400); // 0

//02
let number = 3;

// Solution One
console.log(number + true + true + true ); // 6

// Solution Two
console.log(number * (true + true)); // 6

// Soultion Three
console.log(number * number - (true + true + true) ); // 6

// Soultion Four
console.log( ++number + true + true); // 6

// Solution Five
console.log( number * --number / (true + true)); // 6

// Solution Six
console.log(number* --number); // 6

//03
let num = "10";

// Solution One
console.log(+num + +num); // 20

// Solution Two
console.log(-num + (+num + +num + +num)); // 20

// Solution Three
console.log(Number(num) * (true+true)); // 20

// Solution Four
console.log(+num * +num / (true+true+true+true+true)); // 20

//04
let points = 10;

points = points + true+true+true

console.log(points); // 13

points = points - true-true-true-true-true

console.log(points); // 8;