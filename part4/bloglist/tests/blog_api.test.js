const { test, after, beforeEach } = require('node:test')
const assert = require('node:assert')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const Blog = require('../models/blog')
const User = require('../models/user')
const bcrypt = require('bcrypt')

const api = supertest(app)


const blogsIniciales = [
    {
        title: "hoy es jueves",
        author: "mariachi",
        url: "url1",
        likes: 10
    },
    {
        title: "mañana es viernes",
        author: "agustin",
        url: "url2",
        likes: 50
    }
]

let token

beforeEach(async () => {
    // 👤 1. usuario con hash REAL
    await User.deleteMany({})
    const passwordHash = await bcrypt.hash('abc123', 10)
    const user = new User({ username: 'mariachi', name: 'mario', passwordHash })
    await user.save()

    // 📝 2. blogs iniciales, con ese usuario como dueño
    await Blog.deleteMany({})
    let blogObject = new Blog(blogsIniciales[0])
    blogObject.user = user._id
    await blogObject.save()
    blogObject = new Blog(blogsIniciales[1])
    blogObject.user = user._id
    await blogObject.save()

    // 🔖 3. login para conseguir la pulsera
    const login = await api
        .post('/api/login')
        .send({ username: 'mariachi', password: 'abc123' })
    token = login.body.token
})

test('revisar blogs', async () => {
    const response = await api
        .get('/api/blogs')
        .expect(200)
        .expect('Content-Type', /application\/json/)

    assert.strictEqual(response.body.length, blogsIniciales.length)
})

test('el blog tiene id y no _id', async () => {
    const response = await api.get('/api/blogs')

    response.body.forEach(blog => {
        assert.ok(blog.id)
        assert.strictEqual(blog._id, undefined)
    })
})

test('se puede crear un blog', async () => {
    const nuevoBlog = {
        title: "amar azul",
        author: "vanessa",
        url: "url3",
        likes: 100
    }

    await api
        .post('/api/blogs')
        .set('Authorization', 'Bearer ' + token)
        .send(nuevoBlog)
        .expect(201)
        .expect('Content-Type', /application\/json/)

    const response = await api.get('/api/blogs')

    assert.strictEqual(response.body.length, blogsIniciales.length + 1)

    const titulos = response.body.map(blog => blog.title)
    assert(titulos.includes(nuevoBlog.title))
})

test('si faltan los likes, se guardan en 0', async () => {
    const nuevoBlog = {
        title: "el dia despues de mañana",
        author: "franco",
        url: "url3",

    }

    const response = await api
        .post('/api/blogs')
        .set('Authorization', 'Bearer ' + token)
        .send(nuevoBlog)
        .expect(201)
        .expect('Content-Type', /application\/json/)

    assert.strictEqual(response.body.likes, 0)
})

test('si falta el title, responde 400 y no se guarda', async () => {
    const nuevoBlog = {
        author: "jessica",
        url: "url0",
        likes: 10

    }

    const response = await api
        .post('/api/blogs')
        .set('Authorization', 'Bearer ' + token)
        .send(nuevoBlog)
        .expect(400)

    const peticion = await api.get('/api/blogs')


    assert.strictEqual(peticion.body.length, blogsIniciales.length)
})

test('si falta la url, responde 400 y no se guarda', async () => {
    const nuevoBlog = {
        title: "navidad",
        author: "penelope",
        likes: 15
    }

    const response = await api
        .post('/api/blogs')
        .set('Authorization', 'Bearer ' + token)
        .send(nuevoBlog)
        .expect(400)

    const peticion = await api.get('/api/blogs')

    assert.strictEqual(peticion.body.length, blogsIniciales.length)
})

test('si no manda token, responde 401 y no se guarda', async () => {
    const nuevoBlog = {
        title: "sin pulsera",
        author: "intruso",
        url: "url4"
    }

    await api
        .post('/api/blogs')
        .send(nuevoBlog)
        .expect(401)

    const peticion = await api.get('/api/blogs')

    assert.strictEqual(peticion.body.length, blogsIniciales.length)
})

test('si borra un blog, responde 204 sin devolver nada', async () => {
    const peticion = await api.get("/api/blogs")
    const blogAEliminar = peticion.body[0]

    await api
        .delete("/api/blogs/" + blogAEliminar.id)
        .set('Authorization', 'Bearer ' + token)
        .expect(204)

    const peticionFinal = await api.get("/api/blogs")

    assert.strictEqual(peticionFinal.body.length, blogsIniciales.length - 1)
})

test('si actualiza los likes de un blog, responde 200 con los likes nuevos', async () => {
    const peticion = await api.get('/api/blogs')
    const blogAActualizar = peticion.body[0]

    const datosNuevos = { likes: 99 }

    const response = await api
        .put('/api/blogs/' + blogAActualizar.id)
        .send(datosNuevos)
        .expect(200)
        .expect('Content-Type', /application\/json/)

    assert.strictEqual(response.body.likes, 99)
})


after(async () => {
    await mongoose.connection.close()
})