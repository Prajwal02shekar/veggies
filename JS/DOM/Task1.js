

 async function getProducts() {
   let res= await fetch('https://fakestoreapi.com/products')
   console.log(res)
   let productsData=await res.json();
   console.log(productsData)

   let section=document.createElement('section')
   document.body.appendChild(section)


   productsData.map((product)=>{
    console.log(product)

    let aside=document.createElement('aside')
    console.log(aside)
    section.appendChild(aside)

    let h3=document.createElement('h3')
    h3.innerText=`${product.title}`

    let img=document.createElement('img')
    img.src=`${product.image}`
    
    let p=document.createElement('p')
    p.innerText=`$ ${product.price}`

    let btn=document.createElement('button')
    btn.innerText="Add to cart"


   aside.append(h3,img,p,btn)
   })
}
getProducts()

