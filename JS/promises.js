// new Promise((res,rej)=>{
//     res("Resolved");
//     rej("Rejected");
// }).then((a)=>{
//     console.log(a)
// }).catch((b)=>{
//     console.log(b)
// })


// let p1=new Promise((resolve, reject) => {
//     let isRoomCleaned=true;
//     if(isRoomCleaned){
//         resolve("Room is cleaned")
//     }else{
//         reject("Room is not cleaned")
//     }
// })

// p1.then((res)=>{
//     console.log(res)
// }).catch((err)=>{
//     console.log(err)
// })


//! fetch()

//? Github users api
//! https://api.github.com/users

//? Products API
//! https://fakestoreapi.com/products

//? Users API
//! https://jsonplaceholder.typicode.com/users

//? Products API
//! https://dummyjson.com/products

//? Users API
//! https://dummyjson.com/users



// fetch("https://api.github.com/users")
// .then((res)=>{
//     console.log(res)
//     let data=res.json()
//     console.log(data)
//     data.then((response)=>  {
//         console.log(response)

//         response.map((user)=>{
//             console.log(user.login)
//         })
//     }).catch((error)=>{
//         console.log(error)
//     })
// }).catch((err)=>{
//     console.log(err)
// })



// fetch("https://fakestoreapi.com/products").then((res)=>{
//     console.log(res)
//     let productsData=res.json();
//     console.log(productsData)

//     productsData.then((data)=>{
//         console.log(data)

//         data.forEach((product)=>{
//             // console.log(product)
//             console.log(product.title)
//             console.log(product.price
                
//             )


//         })
//     })
// })



//! async and await


// async function getUsers(){
//    let response= await fetch('https://jsonplaceholder.typicode.com/users')
//    console.log(response)
//    let usersData= await response.json();
//    console.log(usersData)

//    usersData.forEach((user)=>{
//     console.log(user.username)
//    })
// }
// getUsers()




// async function getProducts(){
//    let res=await fetch('https://dummyjson.com/products')
//    console.log(res)

//    let data= await res.json();
//    console.log(data.products)

//    data.products.map((prod)=>{
//     console.log(prod.title)
//     console.log(prod.price)
//     console.log(prod.category)
//    })

// }
// getProducts()

//!   https://fakestoreapi.noksha.dev/api/products



// fetch('https://fakestoreapi.noksha.dev/api/products')
// .then((res)=>{
//     console.log(res)
//     let data=res.json();
//     console.log(data)

//     data.then((res)=>{
//         console.log(res.data)

//         res.data.map((prod)=>{
//             console.log(prod.title)
//             console.log(prod.price)
//         })
//     }).catch((err)=>{
//         console.log(err)
//     })
// }).catch((err)=>{
//     console.log(err)
// })



async function products(){
   let res=await fetch('https://fakestoreapi.noksha.dev/api/products')
   console.log(res)
   let finalData=await res.json();
   console.log(finalData.data)


   finalData.data.map((prod)=>{
    console.log(prod.title)
    console.log(prod.price)
    console.log(prod.brand)

   })
}
products()