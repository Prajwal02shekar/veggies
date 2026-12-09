//! DOM Methods

//? getElemenetById()


// let h1Tag=document.getElementById('head1')
// console.log(h1Tag)
// h1Tag.style.backgroundColor="red"


// let h1=document.getElementById('head2')
// console.log(h1)
// h1.style.color="white"
// h1.style.backgroundColor="purple"

//? getElemenetByClassName()


// let p = document.getElementsByClassName('para')
// console.log(p)


// for (let i = 0; i < p.length; i++) {
//     p[i].style.color = "red"
//     p[i].style.backgroundColor = "black"
    
// }

// console.log(p[0])
// console.log(p[1])
// console.log(p[2])


//? getElemenetByTagName()

// let pTag=document.getElementsByTagName('p')
// console.log(pTag)


// for (let i = 0; i < pTag.length; i++) {
//     pTag[i].style.color = "red"
//     pTag[i].style.backgroundColor = "black"
    
// }

// let h1=document.getElementsByTagName('h1')
// console.log(h1)


//? querySelector()

// let h1TAg=document.querySelector('h1')
// console.log(h1TAg)

// let h1=document.querySelector('#head2')
// console.log(h1)



//?//? querySelectorAll()

let pTag=document.querySelectorAll('.para')
console.log(pTag)


let p=document.querySelectorAll('p')
console.log(p)

p.forEach((ele)=>{
    console.log(ele)
})