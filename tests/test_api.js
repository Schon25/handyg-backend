const axios = require('axios')
const base = process.env.API_BASE || 'http://localhost:4000'

async function run(){
  try{
    console.log('GET /api/jobs')
    const jobs = await axios.get(`${base}/api/jobs`)
    console.log('jobs length:', jobs.data.length)

    console.log('POST /api/jobs')
    const newJob = { name: 'Test User', phone: '+26481112233', service: 'plumbing', address: 'Windhoek', date: '2025-11-10' }
    const res = await axios.post(`${base}/api/jobs`, newJob)
    console.log('posted job id:', res.data.job.id)

    console.log('GET /api/workers')
    const workers = await axios.get(`${base}/api/workers`)
    console.log('workers length:', workers.data.length)

    console.log('All tests passed (basic).')
  }catch(e){
    console.error('Test failed:', e.message)
    process.exit(1)
  }
}
run()
