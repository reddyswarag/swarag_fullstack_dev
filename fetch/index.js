// this is an older syntax to make a fetch request in javascript which uses .then() method which gives us the result 
// of fetch (usually a JSON data) in a parameter in a callback function.

// function func(response){
//     return response.json()
// }

// function displayFunc(jsObj){
//     const imgEl = document.getElementById('img-el')
//     imgEl.src = jsObj.message
//     imgEl.alt = "image from fetch"
//     console.log(jsObj)
// }
// fetch('https://dog.ceo/api/breeds/image/random')
//     .then(func)
//     .then(displayFunc)


// the newer syntax of fetching is using asyn and await methods and await is valid only inside async functions 
// async function fetchImg(){
//     const response =  await fetch("https://www.boredapi.com/api/activity") //what happens if you remove await and just log promise?
//     const data =  response.json()
//     console.log(data)
//     setTimeout(()=>{console.log(data)}, 4000)
//     setTimeout(()=>{console.log(data)}, 4000)
// }

// fetchImg()


// const link = 'https://apis.scrimba.com/jsonplaceholder/posts'

// async function waitFetch(link){
//     try{
//         const response = await fetch(link, {
//             method: "POST",
//             body: JSON.stringify({
//                 title: "Holiday Nightmares",
//                 body: "when I was kidnapped",
//                 userId:188
//             }),
//             headers:{
//                 'Content-Type':"application/json"
//             }
//         })
//         const data = await response.json()
//         if(response.ok === false){
//             throw new Error(" custom made error = something wrong with the endpoint")
//         }
//         console.log(data)
//     }catch(err){
//         console.log(err)
//         console.log('custom error')
//     }finally{
//         console.log('process completed successfully')
//     }
// }

// waitFetch(link)

async function randFunc(){
    const response = fetch('https://apis.scrimba.com/jsonplaceholder/posts')
    console.log(response)
    setInterval(console.log(response), 6000)

}

randFunc()