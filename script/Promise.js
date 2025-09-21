function addCart(){

    let promise = new Promise((resolve,reject)=>{
        setTimeout(()=> {
           resolve("Your product is added successfully")
        },8000)
    })

    return promise
}


function Promocode(){

    let promise = new Promise((resolve,reject)=>{
         setTimeout(()=> {
           resolve("Promocode is applied")
        },5000)
    })
    return promise
}

function paymentProcess(){

     let promise = new Promise((resolve,reject)=>{
         setTimeout(()=> {
           resolve("Payment is done")
        },5000)
    })

    return promise
}

addCart()
    .then(
        (data)=>{
            console.log("Product::::",data)
            Promocode().then(
                (data) => {
                    console.log("Promocode :::",data)
                    paymentProcess().then(
                        (data)=> {
                            console.log("Payment :::",data)
                        },
                        (error) => console.log("Payment make error")
                    )
                },
                (error)=> console.log("Promocode Error")
            )
        },
        (error)=> console.log("Product Error")
    
    )