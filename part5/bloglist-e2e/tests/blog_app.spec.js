const { test, expect, beforeEach, describe } = require('@playwright/test')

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

    test('Login form is shown', async ({ page }) => {
        await expect(page.getByText('Log in to application')).toBeVisible()
        await expect(page.getByText('username')).toBeVisible()
        await expect(page.getByText('password')).toBeVisible()
        await expect(page.getByText('login')).toBeVisible()
    })

    describe('Login', () => {
        test('succeeds with correct credentials', async ({ page }) => {
            await page.getByLabel('username').fill('mariachi')
            await page.getByLabel('password').fill('abc123')
            await page.getByRole('button', { name: 'login' }).click()
            await expect(page.getByText('mario logged in')).toBeVisible()
        })

        test('fails with wrong credentials', async ({ page }) => {
            await page.getByLabel('username').fill('mariachi')
            await page.getByLabel('password').fill('xyz321')
            await page.getByRole("button", { name: "login" }).click()
            await expect(page.getByText('invalido')).toBeVisible()
        })
    })

    describe('When logged in', () => {
        beforeEach(async ({ page }) => {
            await page.getByLabel("username").fill("mariachi")
            await page.getByLabel("password").fill("abc123")
            await page.getByRole("button", { name: "login" }).click()
        })


        test('a new blog can be created', async ({ page }) => {
            await page.getByRole("button", { name: "crea tu blog" }).click()
            await page.getByLabel("title").fill("titulo")
            await page.getByLabel("author").fill("author")
            await page.getByLabel("url").fill("url")
            await page.getByRole("button", { name: "create" }).click()
            await expect(page.getByText('titulo author')).toBeVisible()
        })

        describe('and a blog exists', () => {
            beforeEach(async ({ page }) => {
                await page.getByRole('button', { name: 'crea tu blog' }).click()
                await page.getByLabel('title').fill('blog para likear')
                await page.getByLabel('author').fill('mario')
                await page.getByLabel('url').fill('url')
                await page.getByRole('button', { name: 'create' }).click()
                await page.getByText('blog para likear mario').waitFor()
            })

            test('a blog can be liked', async ({ page }) => {
                await page.getByRole('button', { name: 'view' }).click()
                await expect(page.getByText('likes 0')).toBeVisible()

                await page.getByRole('button', { name: 'like' }).click()
                await expect(page.getByText('likes 1')).toBeVisible()
            })

            test('the creator can delete the blog', async ({ page }) => {
                page.on('dialog', dialog => dialog.accept())

                await page.getByRole('button', { name: 'view' }).click()
                await page.getByRole('button', { name: 'remove' }).click()

                await expect(page.getByText('blog para likear mario')).not.toBeVisible()
            })

            test('only the creator sees the remove button', async ({ page, request }) => {
                await request.post('http://localhost:3004/api/users', {
                    data: { username: 'otro', name: 'Otro Usuario', password: 'otra123' }
                })

                await page.getByRole('button', { name: 'logout' }).click()

                await page.getByLabel('username').fill('otro')
                await page.getByLabel('password').fill('otra123')
                await page.getByRole('button', { name: 'login' }).click()
                await expect(page.getByText('Otro Usuario logged in')).toBeVisible()

                await page.getByRole('button', { name: 'view' }).click()
                await expect(page.getByRole('button', { name: 'remove' })).not.toBeVisible()
            })
        })
    })


})

