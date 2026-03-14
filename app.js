require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const postModel = require('./models/post.model')
const dns = require('dns')
dns.setServers(['8.8.8.8', '8.8.4.4'])

const app = express()
app.use(express.json())// biz json orqali qabul qilamiz va sen ham terminalga keladiganlarni json bilan ko'rsat degan bo'lamiz!

// endpoint yozamiz.
app.get('/', async(req,res)=>{
    try{
        const allPosts = await postModel.find()
        res.status(200).json(allPosts)
    }catch(err){
        res.status(500).json(err)
    }
})

app.post('/', async(req, res) => {
    try{
        const {title, body} = req.body // destruktizatsiya orqali chiqarib olish hisoblanadi.
        const newPost = await postModel.create({title, body})//ma'lumotlarni yozmoqdamiz monboDB ichiga
        res.status(201).json(newPost)
    }catch(err){
        res.status(502).json(err)
    }
})   

app.delete('/:id', (req, res) => {//console'ga {id: 321} raqam bu yerda ixtiyoriy bo'ladi.
    console.log(req.params);
    const {id} = req.params
    res.send(id) // o'chirilgan id raqami qaytadi.
})

app.put('/:id', (req, res)=>{// biz put yordamida berilgan id'dagi qiymatni body'sini o'zgartirishimiz mumkin bo'ladi men id yordamida shu qismga body tanasini yuborgan bo'ladi. yani malumotlar bazasida o'zgarish qilgan bo'lamiz.
    const {id} = req.params
    const body = req.body

    res.json({id, body})// frontga qaytarayotgan qiymat hisoblanadi.
})



const DB_URL = process.env.DB_URL

const PORT = 8090

const Bankai = async() => {
    try{
        await mongoose.connect(DB_URL).then(() => console.log('connect db'))
        app.listen(PORT, () => {
            console.log(`Listening on - http://localhost:${PORT}`);
        })
    }catch(err){
        console.log(`Error connecting with db: ${err}`);
    }
}

// app.listen(PORT, ()=>console.log(`Listening on - http://localhost:${PORT}`))
Bankai()