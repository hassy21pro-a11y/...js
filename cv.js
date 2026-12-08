


let firstNames = ["Ali", "Bilal"];
let lastNames = ["Raza", "Khan"];

for (let i = 0; i < firstNames.length; i++) {

    for (let j = 0; j < lastNames.length; j++) {

        console.log(firstNames[i] + " " + lastNames[j]);

    }

}
let city = prompt("Enter your city:");

console.log(city.toUpperCase());
console.log(city.toLowerCase());


let name = prompt("Enter your name:");

console.log(name);
console.log(name.length);


let sentence = "I am learning JavaScript";

let result = sentence.indexOf("bug");

if (result === -1) {
    console.log("Not found");
} else {
    console.log("Found at index: " + result);
}


let studentName = "Hussain";

console.log(studentName.charAt(0));
console.log(studentName.charAt(3));
console.log(studentName.charAt(studentName.length - 1));


let message = "This is a bad day. Bad weather too.";

let result1 = message.replace("bad", "good");

let result2 = message.replaceAll("Bad", "Good");

console.log(result1);
console.log(result2);


let studentTextA = "  hussain  ";

let cleanNameA = studentTextA.trim();

console.log(cleanNameA);
console.log(cleanNameA.toUpperCase());
console.log(cleanNameA.length);





let messageA = "Hello Hussain, no spam here";

if (messageA.includes("spam")) {
    console.log("Forbidden word found!");
} else {
    console.log("Clean message!");
}





let formatterInputA = prompt("Enter your name or sentence:");

let formatterCleanA = formatterInputA.trim().toLowerCase();

let formatterSafeA = formatterCleanA.replaceAll("spam", "***");

console.log("Clean output:", formatterSafeA);



let number26 = 7.6;

console.log(Math.round(number26));
console.log(Math.floor(number26));
console.log(Math.ceil(number26));





let dice = Math.floor(Math.random() * 6) + 1;

let token = Math.floor(Math.random() * 100) + 1;

console.log("Dice Number:", dice);
console.log("Random Token:", token);



let price = "45";
let tax = "19.99";

let number1 = parseInt(price);
let number2 = parseFloat(tax);

console.log(number1);
console.log(number2);
console.log(number1 + number2);



let value29 = Number("120");
let text29 = (120).toString();

console.log(value29, typeof value29);
console.log(text29, typeof text29);



let bill30 = 123.45678;

let finalBill30 = bill30.toFixed(2);

console.log("Original Bill:", bill30);
console.log("Final Bill:", finalBill30);
console.log(typeof finalBill30);




let itemPriceB = Number(prompt("Enter item price:"));
let quantityB = Number(prompt("Enter quantity:"));

let discountPercentB = 10;
let taxPercentB = 5;

let subtotalB = itemPriceB * quantityB;

let discountB = subtotalB * discountPercentB / 100;
let afterDiscountB = subtotalB - discountB;

let taxB = afterDiscountB * taxPercentB / 100;
let totalB = afterDiscountB + taxB;


let couponB = Math.floor(Math.random() * 10) + 1;

console.log("Subtotal:", subtotalB.toFixed(2));
console.log("Discount:", discountB.toFixed(2));
console.log("Tax:", taxB.toFixed(2));
console.log("Final Total:", totalB.toFixed(2));
console.log("Lucky Coupon:", couponB);




let currentDate31 = new Date();

console.log("Current Date and Time:");
console.log(currentDate31);





let date32 = new Date();

let year32 = date32.getFullYear();
let month32 = date32.getMonth();
let day32 = date32.getDay();
let hours32 = date32.getHours();
let minutes32 = date32.getMinutes();

console.log("Year:", year32);
console.log("Month Index:", month32);
console.log("Day of Week:", day32);
console.log("Hours:", hours32);
console.log("Minutes:", minutes32);


let eventDate33 = new Date("December 25, 2026");

let currentDate33 = new Date();

let eventTime33 = eventDate33.getTime();
let currentTime33 = currentDate33.getTime();

let difference33 = eventTime33 - currentTime33;

console.log("Event Date:", eventDate33);
console.log("Event Timestamp:", eventTime33);
console.log("Time Difference:", difference33);



let changedDate34 = new Date("December 25, 2026");

console.log("Original Date:", changedDate34);

changedDate34.setFullYear(2027);
changedDate34.setMonth(0);
changedDate34.setDate(15);

console.log("Updated Date:", changedDate34);






function greetStudent35() {
    console.log("Welcome to JavaScript!");
}

greetStudent35();


function calculateArea36(width, height) {
    let area36 = width * height;
    console.log("Area:", area36);
}

calculateArea36(10, 5);


function applyDiscount37(price, discountPercent) {
    let discount37 = price * discountPercent / 100;
    let finalPrice37 = price - discount37;

    return finalPrice37;
}

let result37 = applyDiscount37(1000, 10);

console.log("Final Price:", result37);







let globalName38 = "Ali";

function showName38() {
    let localName38 = "Bilal";

    console.log("Global Name:", globalName38);
    console.log("Local Name:", localName38);
}





let day39 = 3;

switch (day39) {
    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    case 4:
        console.log("Thursday");
        break;

    case 5:
        console.log("Friday");
        break;

    default:
        console.log("Invalid Day");
}









let grade40 = "B";

switch (grade40) {
    case "A":
        console.log("Excellent");
        break;

    case "B":
        console.log("Very Good");
        break;

    case "C":
        console.log("Good");
        break;

    case "D":
        console.log("Need Improvement");
        break;

    default:
        console.log("Invalid Grade");
}

showName38();

console.log("Outside Function:", globalName38);






function calculatePercentageD(marks, totalMarks) {
    let percentage = (marks / totalMarks) * 100;
    return percentage;
}

function checkGradeD(percentage) {
    let grade;

    if (percentage >= 80) {
        grade = "A";
    } else if (percentage >= 70) {
        grade = "B";
    } else if (percentage >= 60) {
        grade = "C";
    } else if (percentage >= 50) {
        grade = "D";
    } else {
        grade = "F";
    }

    return grade;
}

let studentMarksD = 450;
let totalMarksD = 500;

let percentageD = calculatePercentageD(studentMarksD, totalMarksD);
let finalGradeD = checkGradeD(percentageD);

console.log("Student Marks:", studentMarksD);
console.log("Percentage:", percentageD + "%");
console.log("Grade:", finalGradeD);

switch (finalGradeD) {
    case "A":
        console.log("Remark: Excellent");
        break;

    case "B":
        console.log("Remark: Very Good");
        break;

    case "C":
        console.log("Remark: Good");
        break;

    case "D":
        console.log("Remark: Need Improvement");
        break;

    case "F":
        console.log("Remark: Failed");
        break;

    default:
        console.log("Invalid Grade");
}


















































































































































































































































































































































