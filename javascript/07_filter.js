books = [
    {
    "title": "Example Book Title",
    "author": "Jane Doe",
    "genre": "Science Fiction",
    "publisher": "Example Publishing Co.",
    "publicationDate": "2026",
    
    },
    {
    "title": "Study Book Title",
    "author": "jiva Doe",
    "genre": "Science",
    "publisher": "Study Publishing Co.",
    "publicationDate": "2021",
    },
    {
    "title": "Time Book Title",
    "author": "Time Doe",
    "genre": "Time Fiction",
    "publisher": "Time Publishing Co.",
    },
    {
    "title": "Day Book Title",
    "author": "Day Doe",
    "genre": "Day Fiction",
    "publisher": "Day Publishing Co.",
    "publicationDate": "2020",
    },
];

// const userBooks = books.filter((bk) => bk.genre === 'Day Fiction') 
// console.log(userBooks);
// [
//   {
//     title: 'Day Book Title',
//     author: 'Day Doe',
//     genre: 'Day Fiction',
//     publisher: 'Day Publishing Co.'
//   }
// ]

// when use condition with currly bracket pass return keyword
// const userBook = books.filter((bk)=> { return (bk.publicationDate >2020 && bk.genre == 'Science Fiction')})
// console.log(userBook);
// [
//   {
//     title: 'Example Book Title',
//     author: 'Jane Doe',
//     genre: 'Science Fiction',
//     publisher: 'Example Publishing Co.',
//     publicationDate: '2026'
//   }
// ]

const myNums = [1,2,3,4,5,6,7,8,9,10]
// const newNums = myNums.map((num) => num +10)
// const newNums = myNums.map((num) => {return num +10})
// console.log(newNums)  //[ 11, 12, 13, 14, 15, 16, 17, 18, 19, 20 ]
//callbackfn(value: number, index: number, array: number[]): any

// myNums.forEach((item)=>{
//     console.log(item+10);
// })


// NewNumbers = [1,2,3,4,5,6,7,8,9,10]

// const updateNumbers = NewNumbers.map((num) => num * 10)
//                                 .map((num) => num + 1)
//                                 // .map((num) => num > 40)
//                                 .filter((num) => num > 40) //[ 41, 51,  61, 71, 81, 91, 101]
// console.log(updateNumbers); 


//[
//   false, false, false,
//   true,  true,  true,
//   true,  true,  true,
//   true
// ]



// reduce method

const reduceMethodNums = [1,2,3]
// const totalnumber =  reduceMethodNums.reduce(function(accumulator, currentValue){
//     console.log(`acc: ${accumulator} and current value: ${currentValue}`);
//     // acc: 0 and current value: 1
//     // acc: 1 and current value: 2
//     // acc: 3 and current value: 3
//     return accumulator+currentValue
// },0) // here first time accumulator start from zero
// console.log(totalnumber); //6

 
const myTotal = reduceMethodNums.reduce((acc, currval)=> acc+currval,2)
console.log(myTotal); //8 acc start from 2


const shoppingCart = [
    {
        itemName: "javaScript",
        price: 2999
    },
    {
        itemName: "python",
        price: 3999
    },
    {
        itemName: "data science",
        price: 4999
    },
    {
        itemName: "data analytics",
        price: 5999
    },
]

const TotalPrice = shoppingCart.reduce((acc, itemPrice)=> acc + itemPrice.price , 0)
console.log(TotalPrice); //17996
