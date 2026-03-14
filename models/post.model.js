const {Schema, model} = require('mongoose') // bu yerda obj yaratish uchun tayyor kutubxonalar hisoblanadi. 

const postSchema = new Schema({
    title: {type: String, required: true},
    body: {type: String, required: true}
})

module.exports = model('Post', postSchema)