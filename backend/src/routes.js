import {Router} from 'express'
import multer from 'multer'
import {randomUUID,timingSafeEqual} from 'node:crypto'
import {mkdir,writeFile,unlink} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {rateLimit} from 'express-rate-limit'
import {pool} from './db.js'
import {adminKey,uploadDir} from './config.js'
import {validate,contactRules,applicationRules} from './validate.js'

export const router=Router()
const limit=rateLimit({windowMs:15*60*1000,limit:20,message:{message:'Too many requests. Try again later.'}})
const limits={fileSize:5*1024*1024,files:1,fields:20,fieldSize:20*1024}
const upload=multer({storage:multer.memoryStorage(),limits})
// Check the file's first bytes, not only its extension
const signatures={pdf:'25504446',doc:'d0cf11e0',docx:'504b0304'}

async function insert(table,row){
  const keys=Object.keys(row)
  const [r]=await pool.execute(`INSERT INTO ${table} (${keys.join(',')}) VALUES (${keys.map(()=>'?').join(',')})`,Object.values(row))
  return r.insertId
}
const invalid=(res,errors)=>res.status(400).json({message:'Check the highlighted fields.',errors})

router.post('/contact',limit,upload.none(),async(req,res)=>{
  const {data,errors}=validate(req.body,contactRules)
  if(Object.keys(errors).length) return invalid(res,errors)
  res.status(201).json({id:await insert('messages',data)})
})

router.post('/applications',limit,upload.single('cv'),async(req,res)=>{
  const extra=req.body?.type==='Work'?{role:{max:120}}:{availability:{max:120}}
  const {data,errors}=validate(req.body,{...applicationRules,...extra})
  if(!req.body?.consent) errors.consent='Consent is required.'
  const f=req.file
  let ext
  if(f){
    ext=f.originalname.split('.').pop().toLowerCase()
    if(!Object.hasOwn(signatures,ext)||f.buffer.subarray(0,4).toString('hex')!==signatures[ext]) errors.cv='Use a PDF or Word file up to 5 MB.'
  }
  if(Object.keys(errors).length) return invalid(res,errors)
  let path
  if(f){
    data.cv_file=`${randomUUID()}.${ext}`
    data.cv_name=Buffer.from(f.originalname,'latin1').toString('utf8').slice(-255) // keeps Arabic file names
    path=new URL(data.cv_file,uploadDir)
    await mkdir(uploadDir,{recursive:true})
    await writeFile(path,f.buffer)
  }
  try{ res.status(201).json({id:await insert('applications',data)}) }
  catch(err){ if(path) await unlink(path).catch(()=>{}); throw err }
})

// Admin (read only). Disabled while ADMIN_KEY is empty.
function admin(req,res,next){
  const a=Buffer.from(req.get('x-admin-key')||''),b=Buffer.from(adminKey)
  if(!adminKey||a.length!==b.length||!timingSafeEqual(a,b)) return res.status(401).json({message:'Not authorized.'})
  next()
}
for(const [path,table] of [['applications','applications'],['messages','messages']]){
  router.get(`/admin/${path}`,limit,admin,async(req,res)=>{
    const page=Math.min(10000,Math.max(1,parseInt(req.query.page)||1))
    const [rows]=await pool.query(`SELECT * FROM ${table} ORDER BY id DESC LIMIT 50 OFFSET ?`,[(page-1)*50])
    res.json(rows)
  })
}
router.get('/admin/applications/:id/cv',limit,admin,async(req,res)=>{
  const [[row]]=await pool.execute('SELECT cv_file,cv_name FROM applications WHERE id=?',[req.params.id])
  if(!row?.cv_file) return res.status(404).json({message:'No CV found.'})
  res.download(fileURLToPath(new URL(row.cv_file,uploadDir)),row.cv_name)
})
