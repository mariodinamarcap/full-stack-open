const dummy = (blogs) => {
    return 1
}

const totalLikes = (blogs) => blogs.reduce((suma, blog) => suma + blog.likes, 0)

const favoriteBlog = (blogs) => blogs.reduce((favorito, blog) => favorito.likes > blog.likes ? favorito : blog)

module.exports = { dummy, totalLikes, favoriteBlog }