// function wish(){
//     console.log("Good Morning All")
// }
// wish()


//? Function with parameter

// function wish(name){
//     console.log("Happy Birthday " + name)
//     console.log(`Happy Birthday ${name}`)
// }

// wish("ashith")


//? function with return type

// function add(){
//     return 10+5;
// }

// console.log(add())
// let res=add()
// console.log(res)

//? function with parameter and return type

// function add(n1,n2){
//     return n1+n2
// }

// console.log(add(50,3))

// function greetings(name){
//     return `Hello ${name}`
// }

// console.log(greetings("ullas"))


//! Types of Functions
//? 1. anonymous function

// function (){
//     console.log("Iam a anonoymous function")
// }

//? 2. named function

// function greeting(){
//     console.log("Hello All")
// }
// greeting()

//? 3. function with expression

// let wishes=function greeting(){
//     console.log("Hello All")
// }

// wishes()


// let res=function (){
//     console.log("Iam a anonoymous function")
// }
// res()
//? 4. first class function [or] first citizen function 

// let addition=function add(n1,n2){
//     console.log(n1+n2)
// }

// addition(15,3)
//? 5. arrow function

// ()=>{
//    // STATEMENTS 
// }

// let arrFun=()=>{
//     console.log("Iam a arrow function")
// }
// arrFun()

//! implicit return [without return]

// let add=(n1,n2)=>n1+n2;
// console.log(add(5,3))
// //! explicit return [with return]

// let sub=(n1,n2)=>{
//     return n1-n2
// }
// console.log(sub(10,3))

//? 6. immediate invoke function expression [IIFE]

// (function (){
//     console.log("Iam a anonoymous function")
// })()


// (function add(n1,n2){
//     console.log(n1+n2)
// })(10,5)

//? 7. nested functions

// function parent(){
//     console.log("parent function")

//     function child(){
//         console.log("Child Function")
//     }
//     child()
// }
// parent()

//! javascript closure
// function parent() {
//     console.log("parent function")
//     let a = 10;
//     let b = 20;
//     let c = 30;
//     console.log(a)
//     console.log(b)
//     console.log(c)
//     function child() {
//         console.log("Child Function")
//         console.log(a)
//         console.log(b)
//         console.log(c)
//     }
//     child()
// }
// parent()

//! javascript currying
// function parent(){
//     console.log("parent function")

//     function child(){
//         console.log("Child Function")
//     }
//     return child
// }
// parent()()

//? 8. higher order function [HOF]


//? 9. callback function [CBF]


// function add(n1,n2){
//     console.log(n1+n2)
// }
// function sub(n1,n2){
//     console.log(n1-n2)
// }
// function multiply(n1,n2){
//     console.log(n1*n2)
// }

// function operation(n1,n2,task){
//     task(n1,n2)
// }
// operation(5,3,sub)



function deposit(amount){
    return console.log(`${amount} deposited successfully`)
}
function withdraw(amount){
    return console.log(`${amount} withdraw successfully`)
}
function transfer(amount){
    return console.log(`${amount} transferred successfully`)
}

function bank(amount,operation){
    operation(amount)
}

bank(1000,deposit)
//? 10. generator function
