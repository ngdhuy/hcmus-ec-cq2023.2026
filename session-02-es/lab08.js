/**
 * Define Class
 */

'use strict'

console.clear()

class Parents {
    constructor(value = 'anonymous') {
        this.name = value
    }

    get Name() {
        return this.name
    }

    set Name(value) {
        this.name = value
    }

    toString() {
        return `Name of Object is ${this.name}`
    }

    static getType() {
        return 'Parents'
    }
}


class Child extends Parents {
    constructor(value = 100) {
        super()
        this.height = value
    }

    get Height() {
        return this.height
    }

    set Height(value) {
        this.height = value
    }

    toString() {
        return `${this.name} is tall ${this.height}`
    }

    static getType() {
        return "Child"
    }
}

let parents = new Parents();
console.log(parents)
console.log(parents.Name)
console.log(parents.name)
console.log(parents.toString())
console.log(Parents.getType())

let child = new Child(); 
console.log(child)
console.log(child.Name)
console.log(child.name)
console.log(child.Height)
console.log(child.toString())
console.log(Child.getType())