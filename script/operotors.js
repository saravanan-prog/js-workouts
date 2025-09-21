function Arithmetic(){
    let a = 10
    let b = 5
    let c = a + b
    return c
}
let arithmetiResult = Arithmetic()

function Assignment(){
    let a = 10
    let b = 5 
   // a = b
    return a += b
}

function Comparison(){
    let name = "saravanan"
    let coName = "xyz"
    let result = (name != coName)
    return result
}

function StringOpertor(){
    let a = "10"
    let b = "10"

    return Number(a) + Number(b) 
}

function logicalOperator(){
    let a = 100
    let b = 100

    let c = 50
    let d = 40

    let result = ((a==b) || (c==d))

    return result
}





function ternaryOperator(){
    let firstName = "saravanan"
    let lastName = "saravanan"

    let ternaryResult = (firstName == lastName) ? "Equal value" : "Not equal"

    let LogicalIfResult = (firstName == lastName) && "EQual"

    return result
}


// let ternaryResult = ternaryOperator()
// console.log("ternaryResult ====>",ternaryResult)






function SpreadOperator(){

    let vegtable = ["onion","potatoo","cabage"]
    let fruits   = ["apple","orange","mango"]

    let carrybag = [...vegtable]

    carrybag[0] = "Carrot"

    return [carrybag,vegtable]

}


let SpreadOperatorResult = SpreadOperator()
console.log("SpreadOperatorResult ====>",SpreadOperatorResult)

