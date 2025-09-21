
function upperCase(str){

    let result = {
         orginalText : str,
         uppercase : str.toUpperCase()
    }
    
    return result
}

let uppercaseResult = upperCase("Hello Javascript")
console.log("uppercaseResult======>",uppercaseResult)


function lowerCase(str){
    
    return  {
        orginalText : str,
        lowerCase : str.toLowerCase()
    }
}

let lowerCaseResult = lowerCase("HELLO SARAVANAN")
console.log("lowercaseResult======>",lowerCaseResult)


function stringLength(){
    var text = "HELLO UDYAKUMAR"
    return {
        orginalText: text,
        textLength : text.length
    }
}

let stringLengthResult = stringLength()
console.log("stringLengthResult======>",stringLengthResult)


function charAt(){
    var text = "Ashwin Annadurai"
    //A. Ashwin 
    let result = {
         originalText: text,
         convertedName: ` ${text.charAt(7)}. ${text.slice(7,16)}`
    }

    return result
}

let charAtResult = charAt()
console.log("charAtResult======>",charAtResult)

function textTrim(){
    let text = "                           Hello javascript                         "

    return {
         originalText :text,
         trimText : text.trim().toUpperCase().charAt(0).length
    }
}

let textTrimResult = textTrim()
console.log("textTrimResult======>",textTrimResult)

function repeatText(){
    let text = "Sri ramajayam"

    return {
         originalText :text,
         textReapeat : text.repeat(108)
    }
}

let repeatTextResult = repeatText()
console.log("repeatTextResult======>",repeatTextResult)


function textReplace(){
    let text = "Sri ramajayam"

    return {
         originalText : text,
         textReapeat : text.replace("ramajayam","Ganesa!!")
    }
}

let textReplaceResult = textReplace()
console.log("textReplaceResult======>",textReplaceResult)



function splitConvert(){
    let text = "Sri ramajayam "

    return {
         originalText : text,
         convertedText : text.split('')
    }
}

let splitConvertResult = splitConvert()
console.log("splitConvertResult======>",splitConvertResult)




function IndexofSearch(){
    let text = "Sri ramajayam"

    return {
         originalText : text,
         convertedText : text.indexOf('Sr')
    }
}

let IndexofSearchResult = IndexofSearch()
console.log("IndexOFResult======>",IndexofSearchResult)



function includesSearch(){
    let text = "Sri ramajayam"

    return {
         originalText : text,
         convertedText : text.includes('udhaya')
    }
}

let includesSearchResult = includesSearch()
console.log("includesSearchResult======>",includesSearchResult)

