const express = require("express")
const app = express()

let persons = [
    { id: "1", name: "Arto Hellas", number: "040-123456" },
    { id: "2", name: "Ada Lovelace", number: "39-44-5323523" },
    { id: "3", name: "Dan Abramov", number: "12-43-234345" },
    { id: "4", name: "Mary Poppendieck", number: "39-23-6423122" }
]

app.get(`/api/persons`, (request, response) => {
    response.json(persons)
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

app.delete('/api/persons/:id', (request, response) => {
    const id = request.params.id
    persons = persons.filter(p => p.id !== id)
    response.status(204).end()
})


app.get(`/info`, (request, response) => {
    const ahora = new Date()
    response.send(`hay ${persons.length} personas, ${ahora}`)
})


const PORT = 3004
app.listen(PORT, () =>
    console.log("escuchando en puerto 3004"))