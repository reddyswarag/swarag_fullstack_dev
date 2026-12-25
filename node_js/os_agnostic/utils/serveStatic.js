/*
Challenge 2:

1. Create and export a function called 'serveStatic'. 
   It should take in the base directory as a parameter.

2. Build a path to index.html in the 'public' folder and save it to a const 'filePath'. 
   (Which node module will you need to import to do this? Which method joins the path together?)

3. Log 'filePath' to the console.
*/

import path from 'node:path'
import fs from 'node:fs/promises'
import {jsonResponse} from './jsonResponse.js'
import {getContentType} from './getContentType.js'



export async function serveStatic(baseDir, res, req){
   
   const filePath = path.join(baseDir,
      'public',
      req.url === '/'? 'index.html': req.url
   )
   const ext = path.extname(filePath)
   try{
      const content = await fs.readFile(filePath)
      const contentType = await getContentType(ext)

      console.log(req.url)
      jsonResponse(res, contentType,200, content)
   }catch(err){
      console.log(err)
      if(err.code === 'ENOENT'){
         const errorFilePath = path.join(baseDir, 'public','404.html')
         const content = await fs.readFile(errorFilePath)
         const contentType = getContentType(ext)
         jsonResponse(res, contentType, 404, content)
      }
      return
   }
}
