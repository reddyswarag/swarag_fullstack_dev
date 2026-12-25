// this handles the requests

import {getData} from '../utils/getData.js'
import {jsonResponse} from '../utils/jsonResponse.js'
import {parseJsonBody} from '../utils/parseJsonBody.js'
import {addNewSighting} from '../utils/addNewSighting.js'
import {eventEmitter} from '../events/sightingEvents.js'
import {createAlert} from '../utils/createAlert.js'

// GET

export async function handleGet(res){
    const data = await getData()
    const result = JSON.stringify(data)
    jsonResponse(res, 'text/utf8',200, result)
}


// POST

export async function handlePost(req, res){
    
    try{
        const parsedBody = await parseJsonBody(req)
        await addNewSighting(parsedBody)
        eventEmitter.emit('sightingEvents')
        jsonResponse(res, 'application/json',201, JSON.stringify(parsedBody))
        
    }catch(err){
        console.log(err)
        jsonResponse(res, 'application/json', 400,JSON.stringify(err) )
    }
}


// NEWS function for implementing continious news update for users in the news section for every 3 seconds

export async function handleNews(dirName,req,res){
    dirName = import.meta.dirname
    const filePath = path.join(dirName, "../data", "stories.js")
    const storiesData = await fs.readFile(filePath)
    setInterval(()=>{
        let randomIdx = (Math.random() * storiesData.length)
        let currNews = storiesData[randomIdx]
        
    })
    
}