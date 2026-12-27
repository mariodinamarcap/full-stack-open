
//const jwt = require('jsonwebtoken')
const blogsRouter = require('express').Router()
const Blog = require('../models/blog')
const middleware = require('../utils/middleware')
//const User = require('../models/user')
//💡 jwt y User se van de este archivo: ahora los usa el middleware, no las rutas 📦➡️

blogsRouter.get('/', async (request, response) => {
    const blogs = await Blog
        .find({})
        .populate('user', { username: 1, name: 1 })
    response.json(blogs)
})


blogsRouter.post('/', middleware.userExtractor, async (request, response) => {
    const body = request.body

    const user = request.user

    const blog = new Blog({
        title: body.title,
        author: body.author,
        url: body.url,
        likes: body.likes,
        user: user._id
    })

    const blogGuardado = await blog.save()

    user.blogs = user.blogs.concat(blogGuardado._id)
    await user.save()

    const blogConUsuario = await blogGuardado.populate('user', { username: 1, name: 1 })
    response.status(201).json(blogConUsuario)
})

blogsRouter.delete('/:id', middleware.userExtractor, async (request, response) => {
    const id = request.params.id

    const user = request.user

    const blog = await Blog.findById(id)

    if (blog.user.toString() !== user._id.toString()) {
        return response.status(401).json({ error: 'solo el creador puede borrar este blog' })
    }

    await Blog.findByIdAndDelete(id)
    response.status(204).end()
})

blogsRouter.put('/:id', async (request, response) => {
    const id = request.params.id
    const datosNuevos = { likes: request.body.likes }

    const blogActualizado = await Blog
        .findByIdAndUpdate(id, datosNuevos, { new: true })
        .populate('user', { username: 1, name: 1 })
    response.json(blogActualizado)
})

module.exports = blogsRouter