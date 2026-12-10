const dummy = (blogs) => {
    return 1
}

const totalLikes = (blogs) => blogs.reduce((suma, blog) => suma + blog.likes, 0)

module.exports = { dummy, totalLikes }