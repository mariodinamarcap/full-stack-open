const blogsRouter = require('express').Router()
const Blog = require('../models/blog')

blogsRouter.get('/', async (request, response) => {
    const blogs = await Blog.find({})
    response.json(blogs)
})


blogsRouter.post('/', async (request, response) => {
    const body = request.body
    const blog = new Blog({ title: body.title, author: body.author, url: body.url, likes: body.likes })

    const blogGuardado = await blog.save()
    response.status(201).json(blogGuardado)
})

blogsRouter.delete('/:id', async (request, response) => {
    const id = request.params.id

    await Blog.findByIdAndDelete(id)
    response.status(204).end()
})

blogsRouter.put('/:id', async (request, response) => {
    const id = request.params.id
    const datosNuevos = { likes: request.body.likes }

    const blogActualizado = await Blog.findByIdAndUpdate(id, datosNuevos, { new: true })
    response.json(blogActualizado)
})

module.exports = blogsRouter