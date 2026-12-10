const dummy = (blogs) => {
    return 1
}

const totalLikes = (blogs) => blogs.reduce((suma, blog) => suma + blog.likes, 0)

const favoriteBlog = (blogs) => blogs.reduce((favorito, blog) => favorito.likes > blog.likes ? favorito : blog)

const mostBlogs = (blogs) => {
    const conteo = {}
    let ganador = ''
    let max = 0

    blogs.forEach(blog => {
        if (conteo[blog.author] === undefined) {
            conteo[blog.author] = 1
        } else {
            conteo[blog.author] = conteo[blog.author] + 1
        }

        if (conteo[blog.author] > max) {
            max = conteo[blog.author]
            ganador = blog.author
        }
    })

    return { author: ganador, blogs: max }
}

const mostLikes = (blogs) => {
    const conteo = {}
    let ganador = ''
    let max = 0
    blogs.forEach(blog => {
        if (conteo[blog.author] === undefined) {

            conteo[blog.author] = blog.likes
        } else {
            conteo[blog.author] = conteo[blog.author] + blog.likes
        }

        if (conteo[blog.author] > max) {
            max = conteo[blog.author]
            ganador = blog.author
        }
    })

    return { author: ganador, likes: max }
}

module.exports = { dummy, totalLikes, favoriteBlog, mostBlogs, mostLikes }