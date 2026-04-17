//......JS Execution Context......

// aapne jo bhi file bnai h use js run kese krega
// js single threded language h

// 2 scope m bnti h 
// 1. global execution context ->this

// 2. function execution content

// 3. Eval execution context


// Memory creation phase-> sale variable ko ikatta krke rakha jata h 
// global execution phase -> use this


// let var1 = 10
// let var2 = 20

// function addNum(num1, num2){
//     let total = num1+num2
//     // console.log(total);
//     return total;
// }
// let result1 = addNum(var1, var2)
// let result2 = addNum(10,2)


// Memory Phase                Execution Phase
// var1 = undefined            var1 = 10    
// var2 = undefined            var2= 20
// addNum = undefined          addNum-> new variable environment + execution thread
// result1 = undefined         result1 = 30
// result2 = undefined

// addNUm-> MEmory Phase      Execution Phase
// var1 = undefined            num1 = 10
// var2 = undefined            num2 = 20
// total = undefined           total = 30


// result2 -> Memory Phase     Execution Phase
// var1 = undefined            num1 = 10
// var2 = undefined            num2 = 2
// total = undefined           total = 12

function one(){
    console.log("one")
    two()
}
function two(){
    console.log('two')
    three()
}

function three(){
    console.log('three')
     
}
one()
two()
three()