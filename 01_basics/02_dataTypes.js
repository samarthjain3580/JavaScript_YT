"use strict";   // traeat all JS code as newer version

//alert(3+3)  // we are using nodejs, not browser so alert will not work here

console.log(3+3); console.log("sam")  //it works but no code readability, so we should avoid this type of code writing


let name = "Samarth"  // string
let age = 21          // number
let isLoggedIn = false  // boolean
let state;          // undefined
let nullValue = null;  // null

/* types of DataTypes in JS

PRIMITIVE DATA TYPES

1. number -> 2 to power 53
2. bigInt -> more than 2 to power 53
3. string -> " " (expressed in double quotes)
4. boolean -> true or false
5. null -> standalone value (empty value)
6. undefined -> variable is declared but not defined
7.symbol -> unique value which cannot be changed

*/

console.log(typeof name)  // string
console.log(typeof age)   // number
console.log(typeof isLoggedIn)  // boolean
console.log(typeof state)  // undefined
console.log(typeof nullValue)  // object (this is a bug in JS, it should be null)

