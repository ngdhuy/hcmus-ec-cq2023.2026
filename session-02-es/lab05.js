/** 
 * Statement in ES
 */

console.clear()

a = 10

if (a % 2 == 0)
    console.log(a, "is event")
else
    console.log(a, "is odd")

let b = (a % 3 === 0) ? 0 : 1
console.log(b)

a = 5
b = '5'
console.log(a, "==", b, a == b)
console.log(a, "===", b, a === b)

let c = 0

switch (c) {
    case 1:
        console.log(c)
        break
    case 2:
        console.log(2)
    default:
        console.log("NaN")
}

let arr = [1, 2, 3, "Hello", 4.5]

let i = 0
while(i < arr.length)
    console.log(arr[i++])

i = 0
do {
    console.log(arr[i++])
} while(i < arr.length)

for(let index = 0; index < arr.length; index++)
    console.log(arr[index])

console.log("---------")

for (let obj in arr)
    console.log(obj)

console.log("---------")

for (let obj of arr)
    console.log(obj)

console.log("---------")

arr.forEach(function (item){
    console.log(item)
})