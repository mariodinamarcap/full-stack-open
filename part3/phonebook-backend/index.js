require('dotenv').config()


const express = require("express")
const morgan = require("morgan")
const cors = require('cors')
const app = express()
const Person = require('./models/person')

app.use(express.json())
morgan.token('body', (request) => JSON.stringify(request.body))
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'))
app.use(cors())
app.use(express.static('dist'))

app.get(`/api/persons`, (request, response) => {
    Person.find({}).then(persons => {
        response.json(persons)
    })
})

app.get('/api/persons/:id', (request, response, next) => {
    const id = request.params.id
    Person.findById(id)
        .then(person => {
            if (person) {
                response.json(person)
            } else {
                response.status(404).end()
            }
        })
        .catch(error => next(error))
})

app.delete('/api/persons/:id', (request, response, next) => {
    const id = request.params.id
    Person.findByIdAndDelete(id).then(idEliminado =>
        response.status(204).end())
        .catch(error => next(error))
})

app.post('/api/persons', (request, response, next) => {
    const body = request.body
    if (!body.name || !body.number) {
        return response.status(400).json({ error: 'name or number missing' })
    }

    const person = new Person({ name: body.name, number: body.number })

    person.save().then(personNew => {
        response.status(201).json(personNew)
    }).catch(error => next(error))
})

app.put('/api/persons/:id', (request, response, next) => {
    const id = request.params.id
    const number = request.body.number
    Person.findById(id)
        .then(person => {
            if (!person) {
                return response.status(404).end()
            }
            person.number = number
            return person.save().then(updatedPerson => {
                response.json(updatedPerson)
            })
        })
        .catch(error => next(error))
})


app.get(`/info`, (request, response) => {
    const ahora = new Date()
    Person.countDocuments({}).then(cantidad => {
        response.send(`hay ${cantidad} personas, ${ahora}`)
    })
})

// oficina de reclamos: va al final, despues de todas las rutas
const errorHandler = (error, request, response, next) => {
    console.error(error.message)
    console.log('TIPO DE ERROR:', error.name)

    if (error.name === 'CastError') {
        return response.status(400).send({ error: 'malformatted id' })
    } else if (error.name === 'ValidationError') {
        return response.status(400).json({ error: error.message })
    }

    next(error)
}

app.use(errorHandler)

const PORT = process.env.PORT || 3004
app.listen(PORT, () =>
    console.log(`escuchando en puerto ${PORT}`))