const bcrypt = require('bcrypt')
const usersRouter = require('express').Router()
const User = require('../models/user')

usersRouter.get('/', async (request, response) => {
    const users = await User
        .find({})
        .populate('blogs', { title: 1, author: 1, url: 1 })

    response.json(users)
})

usersRouter.post('/', async (request, response) => {
    const body = request.body

    if (!body.password || body.password.length < 3) {
        return response.status(400).json({ error: "error contraseña inexistente o muy pocos caracteres" })
    }

    const passwordHash = await bcrypt.hash(body.password, 10)

    const user = new User({
        username: body.username,
        name: body.name,
        passwordHash: passwordHash
    })

    const userGuardado = await user.save()
    response.status(201).json(userGuardado)
})

module.exports = usersRouter