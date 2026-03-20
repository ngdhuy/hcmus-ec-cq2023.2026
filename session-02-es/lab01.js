/**
 * Variable
 */

console.clear()

//? problem off ES

a = 10
console.log("a = ", a, " - ", typeof(a))

a = "Hello world!!!"
console.log("a = ", a, " - ", typeof(a))

//? Define CONSTANT

const MAX = 10
console.log("MAX = ", MAX, " - ", typeof(MAX))

try {
    MAX = 100
    console.log(`MAX = ${MAX}`)
} catch (err) {
    console.error('=> ERROR: cannot change value of CONSTANT')    
}

//? Define variable

var b = 99
console.log(`Global variable b = ${b}`)

function show_variable() {
    console.log(`\t first: b = ${b}`)
    b = 100
    console.log(`\t second: b = ${b}`)
    let c = 88
    console.log(`\t third: c = ${c}`)
}

show_variable()
console.log(`Global variable b = ${b}`)
console.log(`Outside function:c = ${c}`)