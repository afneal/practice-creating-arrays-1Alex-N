const readline = require(`readline-sync`);

let password;
let passLength;
let hasUpperCase;
let hasNum;

do {
    password = readline.question("Enter a password:");

    passLength = password.length >= 8;

    hasUpperCase = /[A-Z]/.test(password);

    hasNum = /\d/.test(password);

    console.log ("Password does not meet requirements");

} while (!passLength || !hasUpperCase || !hasNum);

console.log ("Password selection successful");
