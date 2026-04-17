// function calculateCartPrice1(...num21){ // their is 3... is rest operator it used for get all data values from function
// return num21
// }
// console.log(calculateCartPrice1(10,20,30,40,40))

// function calculateCartPrice(val1, val2, ...num1){ // here in var1=10, var2=20 and num1=[30,40,40] their is 3... is rest operator it used for get all data values from function
// return num1
// }
// console.log(calculateCartPrice(10,20,30,40,40))

const user = {
    username: "niny",
    prices:23
}

function handleObject(anyobject){
    console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`);
    
}
handleObject(user) //Username is niny and price is undefined

