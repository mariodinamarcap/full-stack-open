const { test, after, beforeEach } = require('node:test')
const assert = require('node:assert')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const User = require('../models/user')

const api = supertest(app)

const usersIniciales = [
    {
        username: "mariachi",
        name: "mario",
        passwordHash: "abc123"
    },
    {
        username: "neca",
        name: "vaneesa",
        passwordHash: "123abc"
    },
]



beforeEach(async () => {
    await User.deleteMany({})
    let userObject = new User(usersIniciales[0])
    await userObject.save()
    userObject = new User(usersIniciales[1])
    await userObject.save()
})



test('si username es corto, responde 400 y no se guarda', async () => {
    const nuevoUser = {
        username: "ma",
        name: "mario",
        password: "abc123"
    }

    const response = await api
        .post('/api/users')
        .send(nuevoUser)
        .expect(400)

    const peticion = await api.get('/api/users')

    assert.strictEqual(peticion.body.length, usersIniciales.length)
})

test('si password es corto, responde 400 y no se guarda', async () => {
    const nuevoUser = {
        username: "mariachi777",
        name: "mario",
        password: "a1"
    }

    const response = await api
        .post('/api/users')
        .send(nuevoUser)
        .expect(400)

    const peticion = await api.get('/api/users')

    assert.strictEqual(peticion.body.length, usersIniciales.length)
})

test('si username es repetido, responde 400 y no se guarda', async () => {
    const nuevoUser = {
        username: "mariachi",
        name: "mario",
        password: "abc123"
    }

    const response = await api
        .post('/api/users')
        .send(nuevoUser)
        .expect(400)

    const peticion = await api.get('/api/users')

    assert.strictEqual(peticion.body.length, usersIniciales.length)
})




after(async () => {
    await mongoose.connection.close()
})