// this handles the requests

import {getData} from '../utils/getData.js'
import {jsonResponse} from '../utils/jsonResponse.js'
import {parseJsonBody} from '../utils/parseJsonBody.js'
import {addNewSighting} from '../utils/addNewSighting.js'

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
        jsonResponse(res, 'application/json',201, JSON.stringify(parsedBody))
    }catch(err){
        console.log(err)
        jsonResponse(res, 'application/json', 400,JSON.stringify(err) )
    }
}