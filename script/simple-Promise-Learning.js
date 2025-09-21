let fruits = "apple"
let age = 18
console.log("fruits:::",fruits)


let vegtable = new Promise((res,rej) => {
    res("Onion")
})


vegtable.then(
    (data) => console.log("veg :::",data),
    (error) => console.log("error:::",error)
)
.catch((error)=>console.log("Promise Error::",error))
.finally(()=> console.log("Promise finished..."))
