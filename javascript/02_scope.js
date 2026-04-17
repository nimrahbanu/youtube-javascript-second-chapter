//     let a=110
//     const b=210
//     var c=310
// if(true){
//     let a=10 //block scope
//     const b=20 //block scope
//     var c=30
// }

// console.log(a); //110
// console.log(b); //210
// console.log(c); //30

//+++++++++++ NESTED FUNCTION ++++++++++++++

// function one(){
//     const username = "niny"

//     function two(){
//         const  userid = 12
//         console.log(username); //niny working because bde functin to extend krskte h
   
//         function three(){
//             console.log(userid)
//         }   
//         three()
//     }

//     // console.log(userid); outside access nhi krskte
//     two()
// }
// one()


console.log(addONe(3)) // 4 accessed before initialization
function addONe(num1){
    return num1+1
}

// console.log(expressionfunction(3));//hoisting can't access expression function before initialization

const expressionfunction = function(num2){
    return num2+1
}
console.log(expressionfunction(3));// 4 accessed after initializatoin