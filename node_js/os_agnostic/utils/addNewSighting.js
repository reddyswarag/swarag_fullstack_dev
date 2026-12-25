import fs from 'node:fs/promises'
import {getData} from './getData.js'
import path from 'node:path'
import {sanitizeData} from './sanitizeData.js'


export async function addNewSighting(newSighting){
    try{
        const __dirname = import.meta.dirname
        const filePath = path.join(__dirname,'../data','data.json')
        const newData = newSighting
        let oldData = await getData()
        console.log(`OLD DATA = ${JSON.stringify(oldData)}------------------------------`)
        oldData.push(newData)

        console.log(`NEW DATA = ${JSON.stringify(oldData)}------------------------------`)
        const sanitizedData = await sanitizeData(newData)
        await fs.writeFile(
            filePath,
            JSON.stringify(oldData, null, 2),
            'utf8'
        )
        return
    }catch(err){
        throw err
    }

}