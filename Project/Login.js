let form=document.querySelector('form')
console.log(form)

form.onsubmit=(e)=>{
    e.preventDefault();

    let email=document.querySelectorAll('input')[0].value
    let pwd=document.querySelectorAll('input')[1].value

    console.log(email)
    console.log(pwd)

    let LoginId=JSON.parse(localStorage.getItem('userDetails'))
    console.log(LoginId)

    if(LoginId){
        if(email===LoginId.email && pwd===LoginId.password){
            alert("Login Successfull")
            window.location.href='./HomePage.html'
        }else{
            alert("Invalid Details")
        }
    }
    console.log("Form Submitted")
}