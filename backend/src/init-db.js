import {readFile} from 'node:fs/promises'
import mysql from 'mysql2/promise'
import {db,dbName} from './config.js'
const c=await mysql.createConnection({...db,multipleStatements:true})
const name=mysql.escapeId(dbName)
await c.query(`CREATE DATABASE IF NOT EXISTS ${name} CHARACTER SET utf8mb4; USE ${name};`)
await c.query(await readFile(new URL('./schema.sql',import.meta.url),'utf8'))
await c.end()
console.log(`Database "${dbName}" is ready.`)
