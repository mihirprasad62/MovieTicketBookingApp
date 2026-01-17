import express from "express"
import cors from "cors"
import 'dotenv/config'
import { dbConnection } from "./configs/db.js"
import { clerkMiddleware } from '@clerk/express'

import { serve } from "inngest/express";
import { inngest, functions } from "./inngest/index.js"


// app config
const app=express()
const port= 4000

await dbConnection();

//middleware
app.use(express.json())
app.use(cors())
app.use(clerkMiddleware())

//api end point

app.get('/',(req,res)=>{
    res.send("ApI working great")
})
app.use("/api/inngest", serve({ client: inngest, functions }));

app.listen(port,()=>console.log('server is running',port))