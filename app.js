
// it is only javascript code , because Sir said he will only see code no need to style or live the page

// Q1)Declare 3 variables in one statement.
let var1 = "Hello", var2 = 42, var3 = true;
// Q2)Declare 5 legal & 5 illegal variable names.

// legal variable names

let userName = "Ali";
let _age = 22;
let totalMarks = 480;
let $price = 150;
let first_name = "Sara";

// illegal variable names
let 1user = "Ahmed";      // ❌ starts with a number
let user name = "Ali";    // ❌ space not allowed
let @age = 22;            // ❌ special character not allowed
let for = 10;             // ❌ "for" is a reserved keyword
let first-name = "Sara";  // ❌ hyphen not allowed

// Q3)Display this in your browser

// a) A heading stating “Rules for naming JS variables”
document.write("<h1>Rules for naming JS variables</h1>");

// b) Variable names can only contain ______, ______, ______ and ______. For example $my_1stVariable
document.write("<p>Variable names can only contain letters, numbers, $, and _. For example: $my_1stVariable</p>");

// c) Variables must begin with a ______, ______ or _____. For example $name, _name or name
document.write("<p>Variables must begin with a letter, $ or _. For example: $name, _name or name</p>");

// d) Variable names are case _________
document.write("<p>Variable names are case sensitive</p>");

// e) Variable names should not be JS _________
document.write("<p>Variable names should not be JS reserved keywords</p>");
