import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import multer from 'multer'
import {port,origins} from './config.js'
import {router} from './routes.js'
const app=express()
app.use(helmet(),cors({origin:origins}))
app.get('/health',(req,res)=>res.json({ok:true}))
app.use(router)
app.use((req,res)=>res.status(404).json({message:'Not found.'}))
app.use((err,req,res,next)=>{
  if(err instanceof multer.MulterError) return res.status(400).json({message:'Upload rejected. The CV must be 5 MB or smaller.'})
  console.error(err)
  res.status(500).json({message:'Something went wrong. Try again.'})
})
app.listen(port,()=>console.log(`API on http://localhost:${port}`))
