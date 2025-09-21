function addCart(callback1,callback2){
    setTimeout(()=>{
        console.log("Products Added Successfully !!! ")
        callback2(callback1)
    },5000)
}

function paymentProcess(){
    console.log("Your Order is Placed....")

}
function promocode(callback){
    console.log("youPromocode is applied successfully")
    callback()
}

addCart( paymentProcess,promocode )
