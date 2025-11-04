const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const fs = require('fs')
const path = require('path')

const app = express()
app.use(cors())
app.use(bodyParser.json())

const DB_DIR = path.join(__dirname,'db')
if(!fs.existsSync(DB_DIR)) fs.mkdirSync(DB_DIR, { recursive: true })
const DB = path.join(DB_DIR,'data.json')
function readDB(){
  try{return JSON.parse(fs.readFileSync(DB))}catch(e){return {jobs:[], workers:[]}}
}
function writeDB(data){ fs.writeFileSync(DB, JSON.stringify(data, null, 2)) }

if(!fs.existsSync(DB)){
  const initial = {
    jobs: [
      { id: 1, title: "Leaking tap repair", description: "Fix leaking kitchen tap", price: 300, workerId: 101 },
      { id: 2, title: "Light fitting replacement", description: "Replace ceiling light", price: 250, workerId: 102 }
    ],
    workers: [
      { id: 101, name: "John, Plumber", phone: "+264811234567", services:["plumbing"] },
      { id: 102, name: "Mary, Electrician", phone: "+264811234568", services:["electrical"] }
    ]
  }
  writeDB(initial)
}

app.get('/api/jobs', (req,res)=>{
  const db = readDB();
  res.json(db.jobs)
})

app.post('/api/jobs', (req,res)=>{
  const db = readDB();
  const job = { id: Date.now(), ...req.body, workerId: null, status: 'new' }
  db.jobs.unshift(job)
  writeDB(db)
  res.json({ok:true, job})
})

app.get('/api/workers', (req,res)=>{
  const db = readDB(); res.json(db.workers)
})

app.post('/api/workers', (req,res)=>{
  const db = readDB();
  const w = {id: Date.now(), ...req.body, verified:false}
  db.workers.unshift(w); writeDB(db)
  res.json({ok:true,w})
})

const PORT = process.env.PORT || 4000
app.listen(PORT, ()=>console.log('HandyG API running on', PORT))
