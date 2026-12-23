const promise = new Promise((resolve, reject)=>{
    const success = Math.random() > 0.5
    if(success){
        resolve({"name":"swarag", "age":24})
    }else{
        reject('operation failed')
    }
})


try{
    const response = await promise
    console.log(response)
}catch(err){
    console.log(err)
}

