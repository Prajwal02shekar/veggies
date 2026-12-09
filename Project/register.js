let form = document.querySelector('form')
console.log(form)

form.addEventListener("submit", (e) => {
    e.preventDefault();

    let inputBox = document.querySelectorAll('input')
    console.log(inputBox)


    let data = {}
    inputBox.forEach((input) => {
        // console.log(input.value)
        data[input.name] = input.value
    })

    console.log(data)

    localStorage.setItem('userDetails', JSON.stringify(data))

    alert("User Registered Sucessfully")
    window.location.href = "./Login.html"

    console.log("Form Submitted")
})