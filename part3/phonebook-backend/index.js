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

let persons = [
    { id: "1", name: "Arto Hellas", number: "040-123456" },
    { id: "2", name: "Ada Lovelace", number: "39-44-5323523" },
    { id: "3", name: "Dan Abramov", number: "12-43-234345" },
    { id: "4", name: "Mary Poppendieck", number: "39-23-6423122" }
]

app.get(`/api/persons`, (request, response) => {
    Person.find({}).then(persons => {
        response.json(persons)
    })
})

app.get('/api/persons/:id', (request, response) => {
    const id = request.params.id
    const personaBuscada = persons.find(p => p.id === id)
    if (personaBuscada) {
        return response.json(personaBuscada)
    } else {
        response.status(404).end()
    }
})

app.delete('/api/persons/:id', (request, response, next) => {
    const id = request.params.id
    Person.findByIdAndDelete(id).then(idEliminado =>
        response.status(204).end())
        .catch(error => next(error))
})

app.post('/api/persons', (request, response) => {
    const body = request.body
    if (!body.name || !body.number) {
        return response.status(400).json({ error: 'name or number missing' })
    }

    const person = new Person({ name: body.name, number: body.number })

    person.save().then(personNew => {
        response.status(201).json(personNew)
    })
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
    response.send(`hay ${persons.length} personas, ${ahora}`)
})

// oficina de reclamos: va al final, despues de todas las rutas
const errorHandler = (error, request, response, next) => {
    console.error(error.message)

    if (error.name === 'CastError') {
        return response.status(400).send({ error: 'malformatted id' })
    }

    next(error)
}

app.use(errorHandler)

const PORT = process.env.PORT || 3004
app.listen(PORT, () =>
    console.log(`escuchando en puerto ${PORT}`))