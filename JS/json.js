//! JSON


let employee={
    empId:101,
    empName:"Ullas",
    empAge:23,
    empAddress:"Mysore",
    empDesignation:"Delevloper"
}

console.log(employee)


//? converting object into json
let jsonObj=JSON.stringify(employee)
console.log(jsonObj)

//? converting json into object
let regularObj=JSON.parse(jsonObj)
console.log(regularObj)