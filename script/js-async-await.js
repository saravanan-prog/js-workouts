function Product(){
    let product = ["apple","orange","grapes"]

    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve(product)
        },8000)
    })
}
function PromocodeCheck(promocode){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
           (promocode == 'Fruit100') ? resolve('valid') : reject('Not-valid')
        },8000)
    })
}
function Billing(){
    console.log("Billing process")
}

async function offer(){
    let proudct = await Product()
    console.log(`${proudct} - Offer 50% `)
    let result = await PromocodeCheck('Fruit100')
    console.log("result====>",result)
    Billing()
}


offer()