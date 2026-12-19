const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const loginRouter = require('express').Router()
const User = require('../models/user')

loginRouter.post('/', async (request, response) => {
    const body = request.body

    const user = await User.findOne({ username: body.username })
    const contraseña = user === null
        ? false
        : await bcrypt.compare(body.password, user.passwordHash)

    if (!contraseña) {
        return response.status(401).json({ error: "usuario o contraseña inválido" })
    }

    const datosParaToken = {
        username: user.username,
        id: user._id
    }

    const token = jwt.sign(datosParaToken, process.env.SECRET)

    response.status(200).json({ token, username: user.username, name: user.name })
})

module.exports = loginRouter
