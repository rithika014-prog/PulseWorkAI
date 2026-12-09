/*
let sum=function() {
    console.log(10+20)
    }
    sum();

let a=["prem","dharshan","jayharshan"]
console.log(a)


let a = ["Arjun","Ravi","Vijay"]
console.log("start")
setTimeout(()=>{
    console.log("delayed time")
},2000)
console.log("waiting")
console.log("end")


const mypromise = new Promise((resolve,reject)=>{
let orderPlaced = false;
if(orderPlaced){
    resolve("order successfull")
} else {
    reject("order failed")
}
})
mypromise.then((result)=>{
    console.log(result)
})
.catch((result)=>{
    console.log(result)
}).finally(()=>{
    console.log("no orders")
})

*/

function getDatas() {
    return new Promise((resolve)=>{
        setTimeout(()=>{
        console.log("delayed time")
        resolve()
        },2000)
    })
}
async function display() {
    console.log("start");
    await getDatas()
    console.log("end")
}
display()
