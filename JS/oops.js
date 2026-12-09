//? Class and Objects


// let student={
//     stdId:101,
//     stdName:"Ashith",

//     display(){
//         console.log(this.stdId)
//         console.log(this.stdName)
//     }
// }
// console.log(student)
// student.display()


// class Student{
//     stdId=101;
//     stdName="prajwal"

//     display(){
//         console.log(this.stdName)
//         console.log(this.stdId)
//     }
// }
// let s1=new Student();
// s1.display()




//? constructor

// class Book{
//     constructor(){
//         console.log("Iam a constructor")
//     }
// }

// let b1=new Book()

// class Car{
//     constructor(){
//         console.log("Iam a constructor");
//         this.carName="Polo";
//         this.carVarient="Diseal"
//     }
// }

// let c1=new Car;
// console.log(c1.carName)



// class Car{
//     constructor(name,varient){
//         this.name=name;
//         this.varient=varient

//     }
//     showDetails(){
//         console.log(this.name)
//         console.log(this.varient)
//     }
// }

// let c1=new Car("polo",'petrol')
// c1.showDetails()



class Bank{
    #balance=0;

    getBalance(){
        return this.#balance;
    }

    deposit(amount){
        if(amount>0){
            this.#balance+=amount
        }
    }
    withdraw(amount){
        if(amount<this.#balance)
    }
}

let b1=new Bank();

console.log(b1.getBalance())
b1.deposit(1500)
console.log(b1.getBalance())

