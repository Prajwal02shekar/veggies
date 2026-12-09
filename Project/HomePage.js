let user = JSON.parse(localStorage.getItem('userDetails'))
console.log(user)

let profile = document.getElementById('profile')
console.log(profile)
profile.src = `${user.imageUrl}`

function logout() {
    window.location.href = "Login.html"
}



// Products Data
let products = [
    {
        id: 1,
        name: "Tomato",
        category: "Vegetables",
        price: 30,
        imageUrl: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400&h=300&fit=crop&auto=format"
    },
    {
        id: 2,
        name: "Potato",
        category: "Vegetables",
        price: 40,
        imageUrl: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=300&fit=crop&auto=format"
    },
    {
        id: 3,
        name: "Onion",
        category: "Vegetables",
        price: 35,
        imageUrl: "https://images.unsplash.com/photo-1508747703725-719777637510?w=400&h=300&fit=crop&auto=format"
    },
    {
        id: 4,
        name: "Carrot",
        category: "Vegetables",
        price: 50,
        imageUrl: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=400&h=300&fit=crop&auto=format"
    },
    {
        id: 5,
        name: "Broccoli",
        category: "Vegetables",
        price: 80,
        imageUrl: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400&h=300&fit=crop&auto=format"
    },
    {
        id: 6,
        name: "Cabbage",
        category: "Vegetables",
        price: 35,
        imageUrl: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=400&h=300&fit=crop&auto=format"
    },
    {
        id: 7,
        name: "Spinach",
        category: "Vegetables",
        price: 25,
        imageUrl: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=300&fit=crop&auto=format"
    },
    {
        id: 8,
        name: "Apple",
        category: "Fruits",
        price: 120,
        imageUrl: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=300&fit=crop&auto=format"
    },
    {
        id: 9,
        name: "Banana",
        category: "Fruits",
        price: 50,
        imageUrl: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=300&fit=crop&auto=format"
    },
    {
        id: 10,
        name: "Orange",
        category: "Fruits",
        price: 80,
        imageUrl: "https://images.unsplash.com/photo-1547514701-42782101795e?w=400&h=300&fit=crop&auto=format"
    },
    {
        id: 11,
        name: "Mango",
        category: "Fruits",
        price: 100,
        imageUrl: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&h=300&fit=crop&auto=format"
    },
    {
        id: 12,
        name: "Grapes",
        category: "Fruits",
        price: 90,
        imageUrl: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=400&h=300&fit=crop&auto=format"
    },
    {
        id: 13,
        name: "Watermelon",
        category: "Fruits",
        price: 60,
        imageUrl: "https://images.unsplash.com/photo-1563114773-84221bd62daa?w=400&h=300&fit=crop&auto=format"
    },
    {
        id: 14,
        name: "Pineapple",
        category: "Fruits",
        price: 70,
        imageUrl: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=400&h=300&fit=crop&auto=format"
    },
    {
        id: 15,
        name: "Milk",
        category: "Dairy",
        price: 30,
        imageUrl: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&h=300&fit=crop&auto=format"
    },
    {
        id: 16,
        name: "Cheese",
        category: "Dairy",
        price: 150,
        imageUrl: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&h=300&fit=crop&auto=format"
    },
    {
        id: 17,
        name: "Butter",
        category: "Dairy",
        price: 55,
        imageUrl: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400&h=300&fit=crop&auto=format"
    },
    {
        id: 18,
        name: "Curd",
        category: "Dairy",
        price: 35,
        imageUrl: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop&auto=format"
    },
    {
        id: 19,
        name: "Paneer",
        category: "Dairy",
        price: 90,
        imageUrl: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=300&fit=crop&auto=format"
    },
    {
        id: 20,
        name: "Yogurt",
        category: "Dairy",
        price: 45,
        imageUrl: "https://images.unsplash.com/photo-1571212515416-fca6b4d1960c?w=400&h=300&fit=crop&auto=format"
    },
    {
        id: 21,
        name: "Chicken",
        category: "Meat",
        price: 220,
        imageUrl: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&h=300&fit=crop&auto=format"
    },
    {
        id: 22,
        name: "Mutton",
        category: "Meat",
        price: 750,
        imageUrl: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400&h=300&fit=crop&auto=format"
    },
    {
        id: 23,
        name: "Fish",
        category: "Meat",
        price: 180,
        imageUrl: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=400&h=300&fit=crop&auto=format"
    },
    {
        id: 24,
        name: "Prawns",
        category: "Meat",
        price: 350,
        imageUrl: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=400&h=300&fit=crop&auto=format"
    },
    {
        id: 25,
        name: "Eggs",
        category: "Meat",
        price: 70,
        imageUrl: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=400&h=300&fit=crop&auto=format"
    }
];

console.log(products)

let productContainer = document.getElementById('productContainer')
console.log(productContainer)

function displayProducts(items) {
    productContainer.innerHTML = items.map((prod) => {
        return `
        
         <div class="card">
                <h2>${prod.name}</h2>
                <img src="${prod.imageUrl}" alt="">
                <p>₹ ${prod.price}</p>
                <button onclick="addToCart(${prod.id})">Add to Cart</button>
            </div>
        `
    }).join('')
}

displayProducts(products)

//! -------------------------------------------------------------
function showCategory(items) {

    if (items === "All") {
        displayProducts(products)
    } else {
        let data = products.filter((p) => p.category === items)
        console.log(data)
        displayProducts(data)
    }
}



let cart = JSON.parse(localStorage.getItem('cart')) || []
document.getElementById('cartCount').innerText = `${cart.length}`
function addToCart(id){
    let cart=JSON.parse(localStorage.getItem('cart'))||[]

    let  productData=products.find((p)=>p.id===id)
    cart.push(productData)

    alert(`${productData.name} added to cart`)

    localStorage.setItem('cart',JSON.stringify(cart))

    document.getElementById('cartCount').innerText=`${cart.length}`
}