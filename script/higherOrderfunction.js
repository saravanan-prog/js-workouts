/**
 * HOF - Higher order function
 *     - a function takes an argument one function it is returns to new values is called hof.
 * 
 * HOF types
 *     array itterations functions
 *          forEach - it is simple itteration method doest return anything.
 *          map     - A map is process to itterate existing array to return new array.
 *          filter  - A filter is process to itterate existing array to return new array with test conditon 
 *          reduce - it returns to compute the array single value 
 *          some   - it is returns true or false [it match any one conditon]
 *          every  - it is check every elements
 */



const forEachExample = () => {

  let fruits = ['apple','Orange','grapes']

   fruits.forEach((value,index,arr)=> {
       console.log(`values===>${value} index=====>${index} arr=====>${typeof arr}`) 
    })
}



const mapExample = () => {

   let candidateNames = ["saravanan","karthik"]

   let upperCaseValues = candidateNames.map((values,index,arr)=>{
        return `Mr. ${values.toUpperCase()}`
    })

    return upperCaseValues
}

let mapResult = mapExample() 


const newPriceList = () => {
    const price = [100,200,500,600,50]

   let newPrice = price.map((values,index,arr)=>{
        return values * 2;
    })

    return newPrice
}


let newPricelist = newPriceList() 






const filterExample = () => {

   let candidateNames = ["saravanan","karthik"]
   let  filterdValue = candidateNames.filter((values,index,arr)=>{
        return values != 'Udhaya'
    })

    return filterdValue
}

//console.log(filterExample())

/*  Remove Duplicate Elements  */


function removeDuplicate(){
    let numbers = [100,100,500,500,500,600,600,800]
    let uniqueValues = numbers.filter(
       (values,index,arr)=>{
           return arr.indexOf(values) == index  
       }
    )
    return {
        originalArray: numbers,
        uniqueArray : uniqueValues
    }
}
// console.log(removeDuplicate())

/* Find duplicate elements in array  */

function findingRepeatedValues(){
     let numbers = [100,100,500,500,500,600,600,800]
    let repeatedValues = numbers.filter(
       (values,index,arr)=>{
           return arr.indexOf(values) != index 
           
       }
    )
     
    return {
        originalArray: numbers,
        duplicatedElements : repeatedValues
    }
}

//console.log(findingRepeatedValues())




/*
    Reduce function is an array compressed return single value
 */
const reduceExample = () => {
   let numbers = [100,100,500,500,500,600,600,800]
   let sumofPrice = numbers.reduce((total,values)=>{
    
        return total + values
    },0)

     return {
        originalArray: numbers,
        sumOfValue : sumofPrice
    }
}

//console.log(reduceExample())





/* it is returns to boolean value */

const someExample = () => {

    const candidateNames = ["saravanan","karthik","Udhaya"]

   let  someReturns = candidateNames.some((values,index,arr)=>{
        return values == 'Udhaya'
    })

    return someReturns
}

//console.log("someResult=========>",someExample())

const everExample = () => {

  const candidateNames = ["Udhaya","Udhaya","Saravanan"]
   let  everyReturns = candidateNames.every((values,index,arr)=>{
        return values == 'Udhaya'
    })

    return everyReturns
}


 // console.log("Everyresult=========>",everExample())