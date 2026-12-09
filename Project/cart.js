let user = JSON.parse(localStorage.getItem('userDetails'))
console.log(user)

let profile = document.getElementById('profile')
console.log(profile)
profile.src = `${user.imageUrl}`

function logout() {
    window.location.href = "Login.html"
}

let cart = JSON.parse(localStorage.getItem('cart')) || []
document.getElementById('cartCount').innerText = `${cart.length}`


let cartItems = document.getElementById('cartItems')
console.log(cartItems)
let total = 0;

cartItems.innerHTML = cart.map((item) => {
    total += item.price
    return `
      <div class="card">
      <h3>${item.name}</h3>
            <img src="${item.imageUrl}" alt="">
            <p> ₹ ${item.price}/-</p>
            <button>Remove Item</button>
      </div
    `
}).join('')


document.getElementById('total').innerText=`Total Price: ₹ ${total}`