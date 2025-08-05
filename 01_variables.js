const accountId = "1234567890"
let accountEmail = "lmda@gmail.com"
// accountId = "0987654321" // not allowed, as accountId is a constant mtlb change nahi kar sakta tu 
console.log(`Account ID: ${accountId}, Email: ${accountEmail}`);
accountEmail = "arinz@gmail,com" // allowed, as accountEmail is a variable mtlb change kar sakta hai
console.log(accountEmail);
console.table([accountEmail,accountId])
// constants ko declare sirf const keyword se kar sakte hai, but variables ko let ya var se bhi declare kar sakte hai
     //       {
                //this is called a scope 
       //     }

// we only use let and const in javascript let for variables and const for constants
// bina keyword ke bhi variable declare kar sakte hai, but wo global scope me chale jayega

