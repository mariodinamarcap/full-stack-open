const { test, expect, beforeEach, describe } = require('@playwright/test')

const entrar = async (page, username, password) => {
    await page.getByRole('link', { name: 'login' }).click()
    await page.getByLabel('username').fill(username)
    await page.getByLabel('password').fill(password)
    await page.getByRole('button', { name: 'login' }).click()
}

const crearBlog = async (page, title, author, url) => {
    await page.getByRole('link', { name: 'create new' }).click()
    await page.getByLabel('title').fill(title)
    await page.getByLabel('author').fill(author)
    await page.getByLabel('url').fill(url)
    await page.getByRole('button', { name: 'create' }).click()
    await page.getByRole('link', { name: `${title} ${author}` }).waitFor()
}

describe('Blog app', () => {
    beforeEach(async ({ page, request }) => {
        await request.post('http://localhost:3004/api/testing/reset')
        await request.post('http://localhost:3004/api/users', {
            data: {
                username: 'mariachi',
                name: 'mario',
                password: 'abc123',
            }
        })
        await page.goto('http://localhost:5173')
    })

    describe('Login', () => {
        test('succeeds with correct credentials', async ({ page }) => {
            await entrar(page, 'mariachi', 'abc123')
            await expect(page.getByText('mario logged in')).toBeVisible()
        })

        test('fails with wrong credentials', async ({ page }) => {
            await entrar(page, 'mariachi', 'xyz321')
            await expect(page.getByText('invalido')).toBeVisible()
            await expect(page.getByText('mario logged in')).not.toBeVisible()
        })
    })

    describe('When logged in', () => {
        beforeEach(async ({ page }) => {
            await entrar(page, 'mariachi', 'abc123')
            await expect(page.getByText('mario logged in')).toBeVisible()
        })

        test('a new blog can be created', async ({ page }) => {
            await crearBlog(page, 'titulo', 'author', 'url')
            await expect(page.getByRole('link', { name: 'titulo author' })).toBeVisible()
        })

        describe('and a blog exists', () => {
            beforeEach(async ({ page }) => {
                await crearBlog(page, 'blog para likear', 'mario', 'url')
            })

            test('a blog can be liked', async ({ page }) => {
                await page.getByRole('link', { name: 'blog para likear mario' }).click()
                await expect(page.getByText('likes 0')).toBeVisible()

                await page.getByRole('button', { name: 'like' }).click()
                await expect(page.getByText('likes 1')).toBeVisible()
            })

            test('the creator can delete the blog', async ({ page }) => {
                page.on('dialog', dialog => dialog.accept())

                await page.getByRole('link', { name: 'blog para likear mario' }).click()
                await page.getByRole('button', { name: 'remove' }).click()

                await expect(page.getByRole('link', { name: 'blog para likear mario' })).not.toBeVisible()
            })
        })
    })
})
