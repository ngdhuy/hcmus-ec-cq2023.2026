/**
 * Data-type
 */

console.clear()

let a = 6
console.log(a, typeof(a), isNaN(a))

a = 9.5
console.log(a, typeof(a), isNaN(a))

a = 'Hello world'
console.log(a, typeof(a), isNaN(a))

a = {
    id : 1, 
    name : "Hello Kitty"
}
console.log(a, typeof(a), isNaN(a))

a = [1, 2, 3, 4, 5, {id: 1, name: "Mr Buoi"}]

console.log(a, typeof(a), isNaN(a))


let num = "1.15"
console.log(num, typeof(num), isNaN(num))

// num = parseInt(num) + 25
num = parseFloat(num) + 25
console.log(num, typeof(num), isNaN(num))

let num_2 = "hello"
console.log(num_2, typeof(num_2), isNaN(num_2))
if (isNaN(num_2) == false)
    num_2 = parseInt(num_2)
console.log(num_2, typeof(num_2), isNaN(num_2))
