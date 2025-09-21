function addCart(callback){
    setTimeout(()=>{
        console.log("Products Added Successfully !!! ")
        callback()
    },5000)
}

function paymentProcess(){
    console.log("Your Order is Placed....")
}

addCart( paymentProcess )
