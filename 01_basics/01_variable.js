const accountId = 1444554               // we cannot change the value of accountId as it is declared using const
let accountEmail = "samarth@micro.com"  // we can change the value of accountEmail as it is declared using let
var accountPassword = "12345"           // we can change the value of accountPassword as it is declared using var
accountCity = "Bangalore"              // we can change the value of accountCity as it is declared without any keyword

let accountState;    // we did not defined its value hence it will be undefined

// accountId = 2                // this will give an error as we cannot change the value of accountId   

accountEmail  = "sam@micro.com"
accountPassword  = "2121"
accountCity  = "Delhi"

console.log(accountId);

/* this is multi line comment 
prefer not to use var because of issue in block scope and functional scope 
*/


console.table([accountId, accountEmail, accountCity, accountPassword, accountState])