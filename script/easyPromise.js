const userName = "udhaya kumar"

const getCandidateName = () => {
    let promise = new Promise((resolve,reject) => {
        setTimeout(()=>{
            resolve("saravanan")
        })
    })
    return promise
}
        

console.log(getCandidateName())
// getCandidateName().then(
//     (data)=> console.log("Data=====>",data)
// )



















function voterElegible(age) {

    let voterCheck = age > 18 ? Promise.resolve("Eligble") : Promise.reject("Not-Eligible")
    return voterCheck
}


voterElegible(5).then(
    (fullfilledData) => console.log("Promise Return item ===>",fullfilledData),
    (rejectData) => console.log("Project rejected ===>",rejectData)
)

