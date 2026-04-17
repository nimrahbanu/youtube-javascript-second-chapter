//  when i don't use break it execute all cases instead of default

// const month = "march"
// switch(month){
//     case 'january': 
//         console.log("january")
//         break;
//     case 'february':
//         console.log("february")
//         break;
//     case 'march':
//         console.log("march")
//         break;
//     default:
//         console.log("month not exist");
//         break;
// }

// truthy and falsy values 
//falsy values=> false, 0, -0, BigInt->0n, "", null, undefined, NaN
 // truthy value=> "0", 'false', " ", [], {}, function(){}

// if(undefined){// ""=>false, '""'=>true, []=>true, {}=>true
//     console.log('empty string')
// }else{
//     console.log("not")
// }

// const emptyObject = {}

// if(Object.keys(emptyObject).length === 0){
//     console.log("Object is empty");
    
// }

// console.log(typeof false)// BOOLEAN


//NUllish coalescing operator(??): null undefined

// let val1;
// val1 = 5 ?? 10
// console.log(val1) //5

// // val2 = null ?? 12 //12
// val2 = undefined ?? 12 //12
// console.log(val2) //12 


// Terniary operator
// condition ? true : false;

// const greetings = "Hello WOrlds"
// for(const greet of greetings){
//     console.log(`Each char is ${greet}`);
    
// }

// const map = new Map() // iterable nhi h, unique value hoti h 1 order me jesa hm dete h 
// map.set('IN', "India")
// map.set('USA', 'United states of America')
// map.set('Fr',"France")
// map.set('Fr',"France")

// console.log(map)

// for(const [key, value] of map){
//     // console.log(`${key} :- ${value}` );
//     console.log(key, ':-', value );
// // IN :- India
// // USA :- United states of America
// // Fr :- France
    
// }

//for in loop used for object
// myObject = {
//     js:"javascript",
//     rb: "ruby",
//     cpp : 'c++'
// }

// for(key in myObject){
//     console.log(`${key}`);//js rb cpp
// }



// for(key in myObject){
//     console.log(`${key} value is : ${myObject[key]}`);
//         // js value is : javascript
//         // rb value is : ruby
//         // cpp value is : c++
// }

const programming = ['js','rb','py','java','c++'] 
// array key by defalut start from number

// for(key in programming){
//     // console.log(key); //01234
//     console.log(programming[key]); //js rb py java c++
    
// }
// ----------------------- map -> using for in and for of -------------------
//  const map = new Map() // iterable nhi h, unique value hoti h 1 order me jesa hm dete h 
// map.set('IN', "India")
// map.set('USA', 'United states of America')
// map.set('Fr',"France")
// map.set('Fr',"France")


// for(const key in map){
//     console.log(key) // not working map m iteration nhi kiya jata g
// }


// for(const key of map){
//     console.log(key)
//     // [ 'IN', 'India' ]
//     // [ 'USA', 'United states of America' ]
//     // [ 'Fr', 'France' ]
// }

const coding = ['js','c++','c#','Rb','java','py','php']
// coding.forEach(function(value){
//     console.log(value);
//     // js
//     // c++
//     // c#
//     // Rb
//     // java
//     // py
//     // php
// })

//without function keywords using arrow function
// coding.forEach((values)=>{
//     console.log(values);
//     // js
//     // c++
//     // c#
//     // Rb
//     // java
//     // py
//     // php
// })


// function printMe(items){
//     console.log(items)
//     // js
//     // c++
//     // c#
//     // Rb
//     // java
//     // py
//     // php
// }
// coding.forEach(printMe)

// coding.forEach((value, key, arr)=>{
//     console.log(`value is : ${value} and key is : ${key} and arr is : ${arr}`);
//     // value is : js and key is : 0 and arr is : js,c++,c#,Rb,java,py,php
//     // value is : c++ and key is : 1 and arr is : js,c++,c#,Rb,java,py,php
//     // value is : c# and key is : 2 and arr is : js,c++,c#,Rb,java,py,php
//     // value is : Rb and key is : 3 and arr is : js,c++,c#,Rb,java,py,php
//     // value is : java and key is : 4 and arr is : js,c++,c#,Rb,java,py,php
//     // value is : py and key is : 5 and arr is : js,c++,c#,Rb,java,py,php
//     // value is : php and key is : 6 and arr is : js,c++,c#,Rb,java,py,php
// })


// array k andr object create krte h


// const myCoding = [
//     {
//         languageName : "javascript",
//         languageFileName : " js"
//     },
//     {
//         languageName : "java",
//         languageFileName : " java"
//     },
//      {
//         languageName : "python",
//         languageFileName : " py"
//     },
//      {
//         languageName : "php",
//         languageFileName : "php"
//     }
// ]

// myCoding.forEach((items)=>{
//     // console.log(items['languageName']);
//     console.log(items.languageName);
//     // javascript
//     // java
//     // python
//     // php
// })

// foreach value return nhi krta h

// const myNums = [1,2,3,4,5,6,7,8]
// const newNums = myNums.filter((num) => num> 4)
// console.log(newNums); //[ 5, 6, 7, 8 ]


// {} jb y use krte h to return key word likhna hota h


// const myNums = [1,2,3,4,5,6,7,8]
// const newNums = myNums.filter((num) =>{
//     num > 4 //[]
//    return num > 4 //[ 5, 6, 7, 8 ]
// } )
// console.log(newNums); //[ 5, 6, 7, 8 ]

 