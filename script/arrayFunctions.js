

function additemLast(array,element){
    array.push(element)
    return array
}



function removeElementLast(array){
    array.pop()
    return array
}

function addNewElementFirst(array,element){
    array.unshift(element)
    return array
}

function removeFirstElement(array){
    array.shift()
    return array
}

function getLength(array) {
    return array.length
}
function convertString(array,removesplchar){
    return (removesplchar!=null && removesplchar!=undefined && removesplchar) ? array.join(' ') : array.toString()
}

const fruits = ["apple","orange","grapes","pineapple"]

function copyElements(array){
    
    return array.copyWithin(3,2)
}

function sliceExample(array){
    return array.slice(1,3)
}

function spliceExample(array){
    array.splice(1,2,"kiwi","mango","litchi")
    return array
}



let result = spliceExample(fruits,"kiwi,lemeon")
console.log("result======>",result)