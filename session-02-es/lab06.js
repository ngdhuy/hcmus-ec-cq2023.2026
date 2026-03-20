/**
 * Function in ES
 */

console.clear()

function sum(a, b) {
    return a + b
}

let a = 99
let b = 125
console.log(sum(a, b))

function double(value) {
    value *= 2
    console.log(value)
}

double(b)

console.log(`a = ${a} - b = ${b}`)

function swap(a, b) {
    let temp = a
    a = b
    b = temp
}

swap(a, b)
console.log(`a = ${a} - b = ${b}`)


function swap_2(obj_a, obj_b) {
    let temp = { value: obj_a.value} 
    obj_a.value = obj_b.value
    obj_b.value = temp.value
}

let o_a = { value: 5 }
let o_b = { value: 6}

console.log(`o_a = ${o_a.value} - o_b = ${o_b.value}`)
swap_2(o_a, o_b)
console.log(`o_a = ${o_a.value} - o_b = ${o_b.value}`)