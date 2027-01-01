import mysql from 'mysql2/promise'
import {db,dbName} from './config.js'
export const pool=mysql.createPool({...db,database:dbName,connectionLimit:10})
