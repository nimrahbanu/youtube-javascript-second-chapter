//browser me this ki vlue window object aati h

//Immediately Invoked Function Expressions(IIFE)
//immediatly execution hojae function ka
// 'IIFE' => global scope k pollutions s problem hoti h kai bar
// us global scope k (var, jo declaration h wha ) polution  ko hatane k lie


//..............named IIFE is Test..............
// (function Test(){
//     console.log('DB connected');  
// })();

//..............unamed IIFE..............

// ( ()=>{ // this working when i use semi colon for first funciton 
//  console.log(`another function`);
 
// })()


//..............parameter IIFE..............

((name) =>{
 console.log(`user name is ${name}`);
 
})('niny'); //user name is niny