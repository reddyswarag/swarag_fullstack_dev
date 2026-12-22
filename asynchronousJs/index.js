async function waitFetch(){
    const response = await fetch('https://api.scrimba.com/bored/api/activity')
    .then(response => response.json())
    .then(data=>console.log(data))
    .catch(err=>{
        console.log(err)
    })
    .finally(()=>console.log('operation completed'))
}
waitFetch()