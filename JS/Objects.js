// let student={
//     stdId:101,
//     stdName:"ullas",
//     stdAge:23,
//     stdAddress:{
//         area:"RR Nagar",
//         city:"Bangalore",
//         state:"Karnataka",
//         pincode:560098
//     }
// }

// console.log(student)
// console.log(student.stdId)
// console.log(student.stdName)
// console.log(student.stdAge)
// console.log(student.stdAddress.area)
// console.log(student.stdAddress.city)
// console.log(student.stdAddress.state)
// console.log(student.stdAddress.pincode)




// let student={
//     stdId:101,
//     stdName:"ullas",
//     stdAge:23,
// }
// console.log(student)

// //? adding a new property
// student.stdAddress="Mysore"
// console.log(student)

// //? update a value
// student.stdName="ullas gowda"
// console.log(student)

// //? delete a property
// delete student.stdAge
// console.log(student)


//! Object Inbuilt Methods

let student={
    stdId:101,
    stdName:"ullas",
    stdAge:23,
}
console.log(student)

// console.log(Object.entries(student))
// console.log(Object.keys(student))
// console.log(Object.values(student))


// Object.freeze(student)
//todo -> If object is freezed we cannot able to add, update or delete a existing property

// //? adding a new property
// student.stdAddress="Mysore"
// console.log(student)

// //? update a value
// student.stdName="ullas gowda"
// console.log(student)

// //? delete a property
// delete student.stdAge
// console.log(student)

// console.log(Object.isFrozen(student))


Object.seal(student)

// //? adding a new property
// student.stdAddress="Mysore"
// console.log(student)

// //? update a value
// student.stdName="ullas gowda"
// console.log(student)

// //? delete a property
// delete student.stdAge
// console.log(student)

console.log(Object.isSealed(student))
//todo -> If the object is sealed we can just update a exisitng property and not able to perform add and delete a existing property
