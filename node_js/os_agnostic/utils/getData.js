import path from 'node:path'
import fs from 'node:fs/promises'

async function getData(){
    try{
        const __dirname = import.meta.dirname
        console.log('__dirname : ',__dirname)
        const dataPath = path.join(__dirname, '../data', 'data.json')
        const data = JSON.parse(await fs.readFile(dataPath))
        console.log(data)
        return data
    }catch(err){
        console.log(err)
        return []
    }

}

export {getData}