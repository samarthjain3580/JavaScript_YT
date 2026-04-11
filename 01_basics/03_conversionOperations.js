let score  = true

console.log(typeof score) 

let valueInNumber = Number(score)  // it will convert the string "33" to number 33
console.log(typeof valueInNumber)  // number
console.log(valueInNumber)  // 1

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
  