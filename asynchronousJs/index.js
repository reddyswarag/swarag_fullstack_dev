// async function waitFetch(){
//     const response = await fetch('https://api.scrimba.com/bored/api/activity')
//     .then(response => response.json())
//     .then(data=>console.log(data))
//     .catch(err=>{
//         console.log(err)
//     })
//     .finally(()=>console.log('operation completed'))
// }
// waitFetch()



// try{
//     const response =  await fetch('https://apis.scrimba.com/dog.ceo/api/breeds/images/random')
//     const data = await response.json()
//     if(response.ok===false){
//         throw new Error("use the right base url and the endpoint you dumb fuck!")
//     }
//     console.log(data)

// }catch(err){
//     console.log(err)
//     console.log('custom error')
// }finally{
//     console.log('operation completed')
// }


try{
    const responseEl = await fetch('https://apis.scrimba.com/jsonplaceholder/posts', 
        {
        method: 'POST', 
        body: JSON.stringify({
            title:'holiday nightmare',
            body: 'when I was kidnapped',
            userId: 100
        })
    })
    const data = await responseEl.json()
    if(responseEl.ok === false){
        throw new Error("wrong button bitch!")
    }
    console.log(data)
    
}catch(err){
    console.log(err)
    console.log('custom error')
}finally{
    console.log('processes complete')
}