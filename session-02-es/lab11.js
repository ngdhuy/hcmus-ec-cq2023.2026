/**
 * asyn... wait
 */

console.clear()

async function first() {
    const data = await new Promise(resolve => {
        console.log("Get Data")
        setTimeout(() => {resolve(1000)}, 1000)
    })

    const obj = await new Promise((resolve, reject) => {
        console.log("Get object")
        setTimeout(() => {reject(88)}, 500)
    })

    return [await data, await obj]
}

first()
.then(data => console.log(data))
.catch(err => console.log(err))