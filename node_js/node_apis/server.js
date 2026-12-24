import http from 'node:http'

import {getDataFromDB} from './database/db.js'

import {setRes, filterData} from './utils/utils.js'

const PORT = 8001



const server = http.createServer(async (req,res)=>{
    const destinations = await getDataFromDB()
    if(req.url ==='/api'){

        console.log('/api endpoint correctly contacted')
        setRes(res, "application/json", 200, destinations)

    }else if(req.url.startsWith('/api/continent') && req.method === 'GET'){

        const continent = req.url.split('/').pop()
        const result_continent = filterData('continent',destinations,continent)
        setRes(res, "application/json", 200, result_continent)

    }else if(req.url.startsWith('/api/country')){
        const country = req.url.split('/').pop()
        const result_country = filterData('country', destinations, country)
        console.log(result_country)
        setRes(res, "application/json", 200, result_country)

    }else{

            console.log('/api not accessed')
            const obj = {'error':'API endpoint NOT FOUND'}
            setRes(res, "application/json",404, JSON.stringify(obj))

        }
    })



server.listen(PORT)


