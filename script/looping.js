/**
 *   while loop     - Entry control loop
 *   do-while loop  - Exit control loop
 *   for loop       - initialization; testconditon; increment/decrement
 *   for-in loop    - returns to keys
 *   for-of loop    - returns to values
 */


const whileLoopExample = () =>{
    try{
        let i = 1
        while(i<=15){
            console.log("i===>",i)
            i++;
        }
    }
    catch(error ){
        console.log("Error:::",error)
    }
    
}


const dowhileLoopExample = () =>{
    let i = 1
    //1000 line code
    do {
        console.log(`do while====>${i}`)
        i++;
    }
    while(i<=15)

} 


const forLoopExample = () => {

    for(let i=1; i<=25; i++){
        console.log(`${i} * 5 = ${i*5}`)
    }

}

let fruits = ['apple','Orange','grapes']

const readFruits = () => {
    
    for(let i=0;i< fruits.length; i++){
        console.log('execute:::',fruits[i])
    }
}



const forInExample = (array) => {
    for(let i in array) {
        console.log(`for-in-item====>${array[i]}`)
    }
}



const forOfExample = (array) => {
    for(let item of array) {
        console.log(`for-of-item====>${item}`)
    }
}

forOfExample(fruits)