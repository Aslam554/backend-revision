import express from 'express'
import dotenv from 'dotenv'

dotenv.config()
const app = express()

app.use(express.json())
const port = process.env.PORT || 3000

app.get('/',(req,res)=>{
    res.send("Welcome to Home Page of your ExpressJs backend...")
})

app.get('/tweet',(rew,res)=>{
    res.send("on tweet page")   
})

app.get('/login',(rew,res)=>{
    res.send("<h1 style='color:red;'>Pleasee login first...</h1>")
})

app.get('/userdata',(rew,res)=>{
    res.send("<h1 style='color:green;'>We will get all user data here bro....</h1>")
})
app.listen(port,()=>{
    console.log(`App is running at localhost:${port}`);
})