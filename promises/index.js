// just a simple implementation of promise constructor 

const promise = new Promise((resolve, reject)=>{
    const success = Math.random()>0.5
    if(success === true){
        resolve('promise successful and will be resolved')
    }else{
        reject('promise is rejected and this is not an endpoint error its a home made promise')
    }
})

const response = promise 
console.log(response)
