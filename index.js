import express from 'express'

const app = express()
const PORT = process.env.PORT ?? 8080

app.get('/', (req, res) =>{
    return res.json({msg: 'Hello form the server'})
})

app.listen(PORT, ()=> {
    console.log("server is up and Running on PORT", PORT);  
})