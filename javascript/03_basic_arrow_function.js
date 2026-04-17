//+++++++++--------------  this->current context ko refer krta h ---------++++++++++

// const user = {
//     username: "Nini",
//     price:300,

//     myFunction: function(){
//         // console.log(user.username)
//         console.log(this.username) 
//         console.log(this) //{ username: 'Nini', price: 300, myFunction: [Function: myFunction] }
//     }
// }
// user.myFunction() //Nini

// user.username = "same"
// user.myFunction() // same
// console.log(this) //{}


// function newTesting(){
//     let username = "test"
//     console.log(this.username) //undefined =>  y sirf object me kam krta h
//     console.log(this);
    
// }
// newTesting()


// const newTesting = function (){
//     let username = "test"
//     console.log(this.username) //undefined =>  y sirf object me kam krta h
    
    
// }
// newTesting()


const newTesting = () =>{
    let username = "test"
    console.log(this.username) //undefined =>  y sirf object me kam krta h
    console.log(this) //{}
      
}
newTesting()
// Arrow function → this borrow karta hai (outer se)
// 👉 Normal function → this runtime pe decide hota hai

// -------------------implicit return------------------

// const addTwoExplicit = (num1, num2)=>{ // {} currly bracket use kiya return keyword likhna h
//     return num1+num2
// }
// console.log(addTwoExplicit(12,12))// 24

const addTwoImplicit = (num1,num2) => ({username:"hitesh"}) //(num1+num2)// 44 paranthesis use kiya return keyword nhi likhna h
console.log(addTwoImplicit(22,22)) //{ username: 'hitesh' }