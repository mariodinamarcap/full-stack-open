// 3.13 (escrito por Claude): conexion a MongoDB y modelo Person
const mongoose = require('mongoose')

mongoose.set('strictQuery', false)

const url = process.env.MONGODB_URI

console.log('conectando a MongoDB...')
mongoose.connect(url)
    .then(() => {
        console.log('conectado a MongoDB')
    })
    .catch(error => {
        console.log('error al conectar a MongoDB:', error.message)
    })

const personSchema = new mongoose.Schema({
    name: {
        type: String,
        minLength: 3,
        required: true,
    },
    number: {
        type: String,
        minLength: 8,
        required: true,
        validate: {
            validator: (value) => /^\d{2,3}-\d+$/.test(value),
            message: props => `${props.value} is not a valid phone number`,
        },
    },
})

personSchema.set('toJSON', {
    transform: (document, returnedObject) => {
        returnedObject.id = returnedObject._id.toString()
        delete returnedObject._id
        delete returnedObject.__v
    }
})

module.exports = mongoose.model('Person', personSchema)
