const { test, after, beforeEach } = require('node:test')
const assert = require('node:assert')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const Blog = require('../models/blog')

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

beforeEach(async () => {
    await Blog.deleteMany({})
    let blogObject = new Blog(blogsIniciales[0])
    await blogObject.save()
    blogObject = new Blog(blogsIniciales[1])
    await blogObject.save()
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

after(async () => {
    await mongoose.connection.close()
})