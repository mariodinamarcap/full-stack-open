const express = require("express")
const app = express()


let persons = [
    { id: "1", name: "Arto Hellas", number: "040-123456" },
    { id: "2", name: "Ada Lovelace", number: "39-44-5323523" },
    { id: "3", name: "Dan Abramov", number: "12-43-234345" },
    { id: "4", name: "Mary Poppendieck", number: "39-23-6423122" }
]

app.get('/api/persons', (request, response) => {
    response.json(persons)
})

app.get('/info', (request, response) => {
    const ahora = new Date()
    response.send(`<p>La agenda tiene información de ${persons.length} personas</p><p>${ahora}</p>`)
})





const PORT = 3004
app.listen(PORT, () => {
    console.log(`Servidor corriendo en ${PORT}`)
})