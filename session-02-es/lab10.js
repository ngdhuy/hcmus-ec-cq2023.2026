/**
 * Promise
 */

console.clear()

let is_happy = false

const return_money = () => {
    console.log("Return money")

    return new Promise((resolve, reject) => {
        
        console.log(is_happy)
        if(is_happy)
            return resolve(100)
        else
            return reject(0)
    })
}

return_money()
.then(money => {
    console.log(money)
})
.catch(value => {
    console.log(value)
})
.finally(() => {
    console.log("DONE")
})
