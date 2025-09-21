/***  CONDITONAL STATEMENTS
 * 
 *      if - statement
 *      if -else -statement
 *      Else-if lader -statement
 *      switch statement
 */

const voterElegible = age => {
      if(age > 18)
        return "Elgible"    
}

const productOfferChecking = price => {
    if(price >= 100)
        return "offerAvailable is 10%"
    else
        return "offerNotAvailable"
}

const votercheckingWithProper = age =>{
     if(age>=18)
        return 'Eligble'
     else if(age >= 15 && age<=17)
        return 'Minor'
     else if(age >=8 && age <= 14)
        return 'Adult'
     else if(age >= 5 && age <= 7)
        return 'Child'
     else
       return 'Not-Eligble'
}

const switchStatemntExample = item => {
    let result 

    switch(item){
        case 'bulp':
             result = 'bulp is on'
             break;
        case 'fan' :
            result = 'fan is on'
            break;
        case 'mixi':
            result = 'mixi is on'
            break;
        default:
            result = 'machine not found'
            break;
    }

    return result
}


let result = switchStatemntExample('motor')
console.log("result======>",result)








const voterChecking = age => age >= 18 ? 'Eligble' : age >= 15 && age<=17 ? 'Minor': age >=8 && age <= 14 ? 'Adult'  : age >= 5 && age <= 7 ? 'Child' : 'Not-Eligble'

const justValuechecking = value => {
      return value ?? value
}










