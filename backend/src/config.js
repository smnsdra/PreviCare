import 'dotenv/config'
const e=process.env
export const port=+e.PORT||5000
export const origins=(e.CLIENT_ORIGIN||'http://localhost:5173').split(',').map(s=>s.trim())
export const db={host:e.DB_HOST||'localhost',port:+e.DB_PORT||3306,user:e.DB_USER||'root',password:e.DB_PASSWORD||''}
export const dbName=e.DB_NAME||'previcare'
export const adminKey=e.ADMIN_KEY||''
export const uploadDir=new URL('../uploads/',import.meta.url)
