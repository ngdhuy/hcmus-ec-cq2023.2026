/**
 * Callback in ES
 */

console.clear()

let value = 1 
const func = () => {
    console.log(value)

    setTimeout(() => {
        console.log("#1")
        value++
        console.log("Inside CallBack function: ", value)
        setTimeout(() => {
            console.log("#2")
            value++
            console.log("Inside inside CallBack function: ", value)
            setTimeout(() => {
                console.log("#3")
                value++
                console.log("Inside inside insidt CallBack function: ", value)
                console.log("=>3")
            }, 100)
            console.log("=>2")
        }, 10)
        console.log("=>1")
    }, 1000)
}

func();