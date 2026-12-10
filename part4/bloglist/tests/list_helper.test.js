const { test, describe } = require('node:test')
const assert = require('node:assert')
const listHelper = require('../utils/list_helper')

test('dummy returns one', () => {
    const blogs = []

    const resultado = listHelper.dummy(blogs)
    assert.strictEqual(resultado, 1)
})

describe('total likes', () => {
    test('lista vacia', () => {
        const blog = []
        const resultado = listHelper.totalLikes(blog)
        assert.strictEqual(resultado, 0)
    })
    test('prueba likes', () => {
        const blog = [{
            title: "aprendiendo test",
            author: "mario",
            url: "url",
            likes: 5
        }]
        const resultado = listHelper.totalLikes(blog)
        assert.strictEqual(resultado, 5)
    })
    test('prueba likes suma', () => {
        const blog = [{
            title: "aprendiendo test",
            author: "mario",
            url: "url",
            likes: 5
        }, {
            title: "aprendiendo de la vida",
            author: "agustin",
            url: "url",
            likes: 3
        }]
        const resultado = listHelper.totalLikes(blog)
        assert.strictEqual(resultado, 8)
    })
})

describe('favorite blog', () => {
    test('prueba varios blogs', () => {
        const blog = [{
            title: "aprendiendo test",
            author: "mario",
            url: "url",
            likes: 5
        }, {
            title: "aprendiendo de la vida",
            author: "agustin",
            url: "url",
            likes: 3
        }, {
            title: "el gato joseto",
            author: "vanessa",
            url: "url",
            likes: 10
        }]
        const resultado = listHelper.favoriteBlog(blog)
        assert.deepStrictEqual(resultado, {
            title: "el gato joseto",
            author: "vanessa",
            url: "url",
            likes: 10
        })
    })
})

describe('most Blogs', () => {
    test('autor con más blogs', () => {
        const blog = [{
            title: "aprendiendo test",
            author: "mario",
            url: "url",
            likes: 5
        }, {
            title: "aprendiendo de la vida",
            author: "agustin",
            url: "url",
            likes: 3
        }, {
            title: "el gato joseto",
            author: "mario",
            url: "url",
            likes: 10
        }]
        const resultado = listHelper.mostBlogs(blog)
        assert.deepStrictEqual(resultado, {

            author: "mario",
            blogs: 2

        })
    })
})

describe('most Likes', () => {
    test('autor con más likes', () => {
        const blog = [{
            title: "aprendiendo test",
            author: "mario",
            url: "url",
            likes: 5
        }, {
            title: "aprendiendo de la vida",
            author: "agustin",
            url: "url",
            likes: 3
        }, {
            title: "el gato joseto",
            author: "mario",
            url: "url",
            likes: 10
        }]
        const resultado = listHelper.mostLikes(blog)
        assert.deepStrictEqual(resultado, {
            author: "mario",
            likes: 15
        })
    })
})

