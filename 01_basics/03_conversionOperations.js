let score  = "33acd"

console.log(typeof score) 

let valueInNumber = Number(score)  // it will convert the string "33" to number 33
console.log(typeof valueInNumber)  // number
console.log(valueInNumber)  // NAN

// "33" -> 33
// "33abc" -> NaN (Not a Number)
// true -> 1; false -> 0

let isLoggedIn = "samarth"

let booleanIsLoggedIn = Boolean(isLoggedIn)
console.log(booleanIsLoggedIn);

// 1 -> true; 0 -> false
// "" -> false; "sam" -> true

let someNumber = 33

let StringNumber = String(someNumber)
console.log(StringNumber)
console.log(typeof StringNumber);
  

// *********** OPERATIONS ***********

let value = 20
let negValue = -value
// console.log(negValue)  // -20

// console.log(2+2);       // 4
// console.log(2-2);       // 0
// console.log(2*2);       // 4 
// console.log(2**3);      // 8
// console.log(2/3);       // 0.6666666666666666
// console.log(2%3);       // 2

let str1 = "Hello"
let str2 = "World"
let str3 = str1 + " " + str2
// console.log(str3)  // Hello World

// console.log("1" + 2)  // 12 (string concatenation)
// console.log(1 + "2")  // 12 (string concatenation)
// console.log("1" + "2")  // 12 (string concatenation)
// console.log("1" + 2 +2 ); // 122 (string concatenation)
// console.log(1 + 2 + "2")  // 32 (string concatenation)

console.log(+true); // 1
console.log(true+) // SyntaxError: Unexpected token '+'

let num1, num2, num3 = 2
console.log(num1, num2, num3)  // undefined undefined 2

let count = 20;
console.log(count++)  // 20 (post-increment, returns the value before incrementing)
console.log(count)  // 21 (count is now incremented)
console.log(++count)  // 22 (pre-increment, increments count first then returns it)