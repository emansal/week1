//01
/*
Code One : will not run , because we used script before the element
Code Two :  will run , because we used onload
Code Three : will run because we used script after the element
 */


//02
console.log("%cElzero", "color: blue;font-size: 80px;font-weight: bold;text-align: center;font-family: Arial")

//03
console.log("%cElzero %cWeb %cschool", "color: red;font-size: 40px;", "color: green;font-size: 40px;font-weight: bold", "color: white;font-size: 40px;background-color:blue");

//04
console.group("Group 1");
console.log("Message One");
console.log("Message Two");

  console.group("Child Group");
  console.log("Message One");
  console.log("Message Two");

    console.group("Grand Child Group");
    console.log("Message One");
    console.log("Message Two");
    console.groupEnd();

  console.groupEnd();
console.groupEnd();

console.group("Group 2");
console.log("Message One");
console.log("Message Two");
console.groupEnd();

//05
console.table(["Elzero", "Ahmed", "Sameh", "Gamal", "Aya"])

//06
// console.log("Iam In Console");
// document.write("Iam In Page");

/*console.log("Iam In Console");
document.write("Iam In Page");*/