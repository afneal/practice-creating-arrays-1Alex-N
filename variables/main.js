
let result = "5" - 2; 
let num = Number(result); //Changed the string to a number.
console.log("The result is: " + result);
console.log(typeof result); //Identified the result as a number.

let isValid = Boolean(null);//Changed the string to null.Strings are truthy.
if (isValid) {
    console.log("This is valid!");
}

let age = "25";
let ageNumber = Number(age);//Added Number conversion.
let totalAge = ageNumber + 5;//Changed age to number conversion ageNumber.
console.log("Total Age: " + totalAge);

//Explicit Conversion
let cost = "42";
console.log(cost);
console.log(typeof cost);
let adjustedCost = Number(cost);
console.log(typeof adjustedCost);

//Implicit Conversion
if("Test"){ //This is a string so it is truthy.
  console.log("This is truthy");
}
if(undefined){ //This is undefined so it is falsy and will not run.
  console.log("This is falsy");
}