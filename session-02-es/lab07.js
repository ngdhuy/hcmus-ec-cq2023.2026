/**
 * Function Adv
 */

console.clear()

let a = 100
let b = 200

function sum(a, b) {
    return a + b
}

console.log(sum(a, b))

const func_a = function(a, b) {
    return a + b
}

console.log(func_a(a, b))

const func_b = (a, b) => {
    return a + b
}

console.log(func_b(a, b))

const func_c = (a, b) => a + b

console.log(func_c(a, b))

let arr = [1, 2, 3, 4, 5]

arr.forEach(function(obj, index) {
    obj *= 2
    console.log(index, "-", obj)
})

console.log("--------------")

arr.forEach((obj, index) => {
    obj *= 2
    console.log(index, "-", obj)
})

console.log("--------------")

arr.forEach((obj, index) => console.log(index, "-", obj))