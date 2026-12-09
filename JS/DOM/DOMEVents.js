//! DOM EVENTS

//? Click Events

// let btn=document.querySelector('button')
// console.log(btn)

//? using addEventListerner()

// btn.addEventListener('click',()=>{
//     console.log("Btn Clicked")
//     console.log(10+10)
// })

// btn.onclick=()=>{
//     console.log("Btn Clicked")
// }

//? Mouse Events

// btn.addEventListener('mouseover',()=>{
//     console.log("Mouse over triggred")
// })

// btn.addEventListener('mouseout',()=>{
//     console.log("Mouse out triggred")
// })

// let h2=document.querySelector('h2')
// h2.onmouseover=()=>{
//     console.log("h2 hovered")
// }

// h2.onmouseout=()=>{
//     console.log("h2 out")
// }


//? Keyboard Events
// window.addEventListener('keydown',()=>{
//     console.log("key down triggred")
// })

// window.addEventListener('keyup',()=>{
//     console.log("key up triggred")
// })


// window.onkeydown=()=>{
//     console.log("KEY DOWN")
// }

// window.onkeyup=()=>{
//     console.log("KEY UP")
// }




// function showMessage(){
//     document.querySelector('h1').innerText="Welcome to Javascript"
// }



// function changeColor(color){
//     document.body.style.backgroundColor=color
// }


//? Form Events


let myForm = document.querySelector('form')
console.log(myForm)

myForm.addEventListener('submit', (e) => {
    e.preventDefault()

    let un = document.getElementById('username')
    let email = document.getElementById('email')
    let pwd = document.getElementById('password')
    let phNum = document.getElementById('PhNum')
    console.log(phNum)

    console.log(un.name + ":" + un.value)
    console.log(email.name + ":" + email.value)
    console.log(pwd.name + ":" + pwd.value)
    console.log(phNum.name + ":" + phNum.value)


    console.log("Form Submitted")
})
//! Ways to add events  [2 ways]
//todo -> using addEventListerner()
//todo -> using inbuilt methods

