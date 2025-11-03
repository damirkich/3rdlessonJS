let textField1 = "Lalalai";
let textField2 = "";

if (textField1.trim() !== '' && textField2.trim() !== '') {
    console.log("Обидва поля заповнені");
} else {
    console.log("Не всі поля заповнені");
}



let number1 = 9;
let number2 = 2;

if (number1 + number2 > 10) {
    console.log("The sum is greater than 10");
} else {
    console.log("The sum is not greater than 10");
}


let string = "My phone is cool";

if (string.includes("JavaScript")) {
    console.log("The text contains the word 'Javascript'");
} else {
    console.log("The text doesnt include the word 'JavaScript'");
}


let number = 12;

if (number > 10 && number < 20) {
    console.log("Number is in the range from 10 to 20");
} else {
    console.log("Number is not in the range from 10 to 20");
}



let name = "Damirko";
let email = "youtube@gmail.com";
let password = "ezeshkere";

if (name.length >= 3 && email.includes("@gmail.com") && password.length >= 6) {
    console.log("Redirecting...");
} else {
    console.log("Invalid filling");
}