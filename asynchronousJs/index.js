// // //  all of this is practice codes and not intended for direct execution may cause errors or fetch failures

// // async function waitFetch(){
// //     const response = await fetch('https://api.scrimba.com/bored/api/activity')
// //     .then(response => response.json())
// //     .then(data=>console.log(data))
// //     .catch(err=>{
// //         console.log(err)
// //     })
// //     .finally(()=>console.log('operation completed'))
// // }
// // waitFetch()



// // try{
// //     const response =  await fetch('https://apis.scrimba.com/dog.ceo/api/breeds/images/random')
// //     const data = await response.json()
// //     if(response.ok===false){
// //         throw new Error("use the right base url and the endpoint you dumb fuck!")
// //     }
// //     console.log(data)

// // }catch(err){
// //     console.log(err)
// //     console.log('custom error')
// // }finally{
// //     console.log('operation completed')
// // }


// try{
//     const responseEl = await fetch('https://apis.scrimba.com/jsonplaceholder/posts', 
//         {
//         method: 'POST', 
//         body: JSON.stringify({
//             title:'holiday nightmare',
//             body: 'when I was kidnapped',
//             userId: 100
//         }),
//         headers:
//         {"Content-Type": "application/json"}
//     })
//     const data = await responseEl.json()
//     if(responseEl.ok === false){
//         throw new Error("wrong button bitch!")
//     }
//     console.log(data)
    
// }catch(err){
//     console.log(err)
//     console.log('custom error')
// }finally{
//     console.log('processes complete')
// }
// async function waitFetch(webUrl){
//     const request = await fetch(webUrl, {
//         method: 'POST',
//         body:JSON.stringify({
//             title: 'Swarag',
//             body:'we are landing an internship in summer 2027',
//             userId: 138
        
//         }),
//         headers:
//         {"content-type": "applications/json"}
//     })
// }

// const postUrl = "https://apis.scrimba.com/jsonplaceholder/posts"

// try{    
//     const request = await fetch(postUrl, {
//         method: 'POST',
//         body:JSON.stringify({
//             title: 'Swarag',
//             body:'we are landing an internship in summer 2027',
//             userId: 138
        
//         }),
//         headers:
//         {"content-type": "applications/json"}
//     })
//     if(request.ok === false){
//         throw new Error("wrong url is being used please check the url again")
//     }
//     const data = await request.json()
//     console.log(data)

// }catch(err){
//     console.log(err)
//     console.log('custom error')
// }


const promise = new Promise((resolve,reject)=>{
    const success = Math.random()>0.5
    if(success){
        resolve('successfully resolved the promise')
    }else{
        reject('sorry, rejected')
    }
})

try{
    const response = await promise
    if(response.ok === false){
        throw new Error('failed to resolve the issue')
    }
    console.log(response)
}catch(err){
    console.log(err)
}