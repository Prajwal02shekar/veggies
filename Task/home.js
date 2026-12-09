let myForm = document.querySelector('form')
console.log(myForm)

myForm.onsubmit = (e) => {
    e.preventDefault()
    console.log("Form Submitted")

    let inputBox = document.querySelectorAll('input')
    console.log(inputBox)

    let userDetails = {}
    inputBox.forEach((input) => {
        // console.log(input.value)
        userDetails[input.name] = input.value
    })

    console.log(userDetails)

    localStorage.setItem('formData', JSON.stringify(userDetails))

    let section = document.querySelector('section')
    console.log(section)
    section.innerHTML = `
    <h2>User Details</h2>
        <h4>Username:${userDetails.username} </h4>
        <p>Email:${userDetails.Email}</p>
        <p>Password: ${userDetails.Password}</p>
        <p>Age: ${userDetails.age}</p>
        <p>Ph Number: ${userDetails.phNum}</p>
    `
}