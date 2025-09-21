
function primitiveDataTypes() {

    let a = 10
    let name = "saravanan"
    let price = 10.5 
    let actualPrice = "100"
    let discount = "50%"
    let offer = 50
    let offerAvailble = true
    let date = new Date()


    let retrunData = [a,name,price,actualPrice,discount,offer,date]

    return retrunData
}

let primitiveResult = primitiveDataTypes()

console.log("primitiveResult=======>",primitiveResult)


function nonPrimitiveDatatypes(){

    let names = ["ashwin","udhay","gayathiri","kannadsan","Sangeetha"]
    let carryBag = [10,"carrot",50,false]

    let person = {
        name : 'karupusamy',
        age: 25
    }

    let students = [
       {
          name:'karupusamy',
          age:25,
          course:'Full Stack',
          from:'Thirunelveli'
       },
       {
          name:'krishna babu',
          age:25,
          course:'Full Stack-java',
          from:'Thirunelveli'
       },
       {
          name:'Deva ',
          age:25,
          course:'Full Stack-java',
          from:'Thiruthani'
       }
    ]





    return  students
}

let nonPrimitiveResult = nonPrimitiveDatatypes()

const { name,age } =  nonPrimitiveResult[2]

