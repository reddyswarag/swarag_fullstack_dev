// this handles the requests

import {getData} from '../utils/getData.js'
import {jsonResponse} from '../utils/jsonResponse.js'
import {parseJsonBody} from '../utils/parseJsonBody.js'
import {addNewSighting} from '../utils/addNewSighting.js'
import {eventEmitter} from '../events/sightingEvents.js'
import {createAlert} from '../utils/createAlert.js'
import {stories} from '../data/stories.js'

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

export async function handleNews(req,res){
    res.statusCode = 200
    res.setHeader('Content-Type','text/event-stream')
    res.setHeader('Cache-Control','no-cache')
    res.setHeader('Connection', 'keep-alive')


    


    setInterval(()=>{

        let randomIdx = Math.floor((Math.random() * stories.length))


        
        res.write(
            `data: ${JSON.stringify({
                event: 'latest-news',
                story: stories[randomIdx]
            })}\n\n`
        )
    },3000)
    
}