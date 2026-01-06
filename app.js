
// var city = prompt("Enter city")
// if(city === "Karachi"){
//     alert("Welcome to City of lights")
// }


// var gender = prompt("Enter gender: ")
// if(gender === "male"){
//     alert("Good Morning Sir")
// }else if(gender === "female"){
//     alert("Good Morning Madam")
// }

// var color = prompt("Enter color")
// if(color === "Red"){
//     document.writeln("Must stop")
// }
// if(color === "Yellow"){
//     document.writeln("ready to move")
// }
// else if(color === "Green"){
//     document.writeln("Move now")
// }


// var fuel = +prompt("Remaining Fuel in litre: ")
// if(fuel === 0.25){
//     document.writeln("Fuel Bharlo!!!")
// } else{
//     document.writeln("Fuel bohot hai")
// }


// var a = 4;
// if (++a === 5){
// alert("given condition for variable a is true");
// }
// var b = 82;
// if (b++ === 83){
// alert("given condition for variable b is true");
// }
// var c = 12;
// if (c++ === 13){
// alert("condition 1 is true");
// }
// if (c === 13){
// alert("condition 2 is true");
// }
// if (++c < 14){
// alert("condition 3 is true");
// }
// if(c === 14){
// alert("condition 4 is true");
// }
// var materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;
// if (totalCost === laborCost + materialCost){
// alert("The cost equals");
// }
//  if (true){
// alert("True");
// }
// if (false){
// alert("False");
// }
// if("car" < "cat"){
// alert("car is smaller than cat");
// }

// var sub1 = +prompt("Enter your Urdu marks")
// var sub2 = +prompt("Enter your English marks")
// var sub3 = +prompt("Enter your Maths marks")
// var obtainedmarks = sub1 + sub2 + sub3
// var totalmarks = 300
// var percentage = obtainedmarks/ totalmarks * 100
// document.writeln(`<h1>Mark Sheet</h1>`)
// document.writeln(`Total Marks: ${totalmarks} <br>`)
// document.writeln(`Obtained Marks: ${obtainedmarks} <br>`)
// document.writeln(`Percentage: ${percentage}% <br>`)
// if(percentage >= 80){
//     document.writeln(`The Student secured A-one Grade <br>`)
//     document.writeln("Remarks: Excellent")
// }
// else if(percentage >= 70){
//     document.writeln(`The Student secured A Grade <br>`)
//     document.writeln("Remarks: Good")
// }
// else if(percentage >= 60){
//     document.writeln(`The Student secured B Grade <br>`)
//     document.writeln("Remarks: You need to improve")
// }
// else{
//     document.writeln(`The Student is failed <br>`)
//     document.writeln("Remarks: Sorry")
// }


// var secretnumber = [1,2,3,4,5,6,7,8,9,10]
// var userno = +prompt("Guess the number: ")
// if(userno >=1 && userno <= 10){
//     alert("Bingo! Correct answer")
// }else{
//     alert("Close enough to the correct answer")
// }

// var number = +prompt("Enter your number")
// if(number % 3 === 0){
//     document.writeln("Your number is divisible by 3")
// }
// else(
//     document.writeln("Your number is not divisible by 3")
// )

// var number = +prompt("Enter your number")
// if(number % 2 === 0){
//     document.writeln("Your number is Even number")
// }
// else(
//     document.writeln("Your number is Odd number")
// )

// var temp = +prompt("Enter temp: ")
// if(temp > 40){
//     document.writeln("It is too hot outside")
// }
// else if(temp > 30){
//     document.writeln("The Weather today is Normal")
// }
// else if(temp > 20){
//     document.writeln("Today’s Weather is cool")
// }
// else if(temp > 10){
//     document.writeln("OMG! Today’s weather is so Cool.")
// }


// var firstnum = +prompt("Enter first number")
// var secondnum = +prompt("Enter second number")
// var operator = prompt("Enter Operator")
// var sum = firstnum + secondnum
// var diff = firstnum - secondnum
// var mul = firstnum * secondnum
// var div = firstnum / secondnum
// var mod = firstnum % secondnum
// if(operator === "+"){
//     document.writeln(`The sum of ${firstnum} and ${secondnum} is ${sum}`)
// }
// else if(operator === "-"){
//     document.writeln(`The difference of ${firstnum} and ${secondnum} is ${diff}`)
// }
// else if (operator === "*"){
//     document.writeln(`The product of ${firstnum} and ${secondnum} is ${mul}`)
// }
// else if (operator === "/"){
//     document.writeln(`The division of ${firstnum} and ${secondnum} is ${div}`)
// }
// else if (operator === "%"){
//     document.writeln(`The modulus of ${firstnum} and ${secondnum} is ${mod}`)
// }

// Chp 12-13 work

// let input = prompt("Enter a character:");
// let code = input.charCodeAt(0);
// if (code >= 48 && code <= 57) document.writeln("It is a Number");
// else if (code >= 65 && code <= 90) document.writeln("Uppercase Letter");
// else if (code >= 97 && code <= 122) document.writeln("Lowercase Letter");
// else document.writeln("Special Character or Other");

// let num1 = +prompt("Enter first integer:");
// let num2 = +prompt("Enter second integer:");
// if (num1 > num2) document.writeln(num1 + " is larger");
// else if (num2 > num1) document.writeln(num2 + " is larger");
// else document.writeln("Both are equal");

// let num = +prompt("Enter a number:");
// if (num > 0) document.writeln("Positive");
// else if (num < 0) document.writeln("Negative");
// else document.writeln("Zero");

// let char = prompt("Enter a character:").toLowerCase();
// let isVowel = "aeiou".includes(char) && char.length === 1;
// document.writeln(isVowel); 

// const correctPass = prompt("Enter your password: ") 
// let userPass = prompt("Enter your password again:");
// if (!userPass) {
//     document.writeln("Please enter your password");
// } else if (userPass === correctPass) {
//     document.writeln("Correct! The password you entered matches the original password");
// } else {
//     document.writeln("Incorrect password");
// }

// var greeting;
// var hour = 13;
// if (hour < 18) {
// greeting = "Good day";
// else{
// greeting = "Good evening";
// }

// var greeting = +prompt("Enter hour");
// var hour = 13;
// if (hour < 18) {
//     alert("Good Day")
// }
// else{
//     alert("Good evening");
// }

// let time = +prompt("Enter time in 24hr format (e.g. 1900):");
// if (time >= 0 && time < 1200) {
//     console.log("Good Morning");
// } else if (time >= 1200 && time < 1700) {
//     console.log("Good Afternoon");
// } else if (time >= 1700 && time < 2100) {
//     console.log("Good Evening");
// } else if (time >= 2100 && time <= 2359) {
//     console.log("Good Night");
// } else {
//     console.log("Invalid Time");
// }