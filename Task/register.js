let myForm = document.querySelector('form')
console.log(myForm)

myForm.onsubmit = (e) => {
    e.preventDefault()
    console.log("Form Submitted")

    let inputBox = document.querySelectorAll('input')
    console.log(inputBox)

    let userDetails={}
    inputBox.forEach((input)=>{
        // console.log(input.value)
        userDetails[input.name]=input.value
    })

    console.log(userDetails)

    localStorage.setItem('formData',JSON.stringify(userDetails))

    window.alert("User Registered Successfully")

    window.location.href="./Login.html"
}