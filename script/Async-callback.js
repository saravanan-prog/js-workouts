/***
 *  Sync  - it is excute the code line by line. [Blocking]
 *  Async - [Non-blocking] it is not dependent any code execution.
 *        - generally js is async might be you want convert sync also.
 * 
 * 
 * Async to sync converstation.
 *    - Callback - A function takes an argument another function it execute that.
 *        problem - callback-hells - a multiple argument comes it will track very hard.
 *    - Promise. []
 *    - async await.
 */

function ProductList(callback){
    let product = ["apple","orange","mango"]
    setTimeout(()=>{
        console.log("Products====>",product)
        callback(product)
    },2000)
}

function isOffer(item){
    console.log(`${item} - Flat 50% offer  products.`)
    promoCode(billingPayment)
}
function promoCode(callback){
    setTimeout(()=>{
        console.log("Promo Applied")
        callback()
    },5000)
}
function billingPayment(){
    console.log("Bill paid")
}
//ProductList(isOffer)




/* Problem-1 simple additon program callback */
function addition(a,b,callback){
     let result
    setTimeout(()=>{
        result =  a + b;
        callback(result)
    })
   
   
}
function display(sumofResult){
    console.log("sumofResult=====>",sumofResult)
}
addition(10,5,display)

