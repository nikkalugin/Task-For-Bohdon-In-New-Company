import { test, expect } from "@playwright/test";
import PostsController from "../api-controllers/PostsController";

test.describe('Posts tests', () => {
    let postId = 8;
    let postsController;

    test.beforeEach(async ({ request }) => {
        postsController = new PostsController(request);
    });

    test('/posts GET', async ({ request }) => {
        const response = await request.get('/posts');
        expect(response.status()).toBe(200);

        const json = await response.json();
        expect(json.length).toBe(100);
    });

    test('/posts/8 GET', async ({ request }) => {
        const response = await request.get(`/posts/${postId}`);
        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(body.id).toBe(8);
        expect(body.title).toContain('dolorem dolore');
        expect(body).toHaveProperty('body');
    });

    test('/posts/101 GET', async ({ request }) => {
        const response = await request.get('/posts/101');
        expect(response.status()).toBe(404);
    });

    test('/posts/8/comments GET', async ({ request }) => {
        const response = await request.get(`/posts/${postId}/comments`);
        expect(response.status()).toBe(200);

        const json = await response.json();
        expect(json.length).toBe(5);

        for (const item of json) {
            expect(item).toHaveProperty('postId');
            expect(item.postId).toBe(8);
            expect(item).toHaveProperty('id');
            expect(item).toHaveProperty('name');
            expect(item).toHaveProperty('email');
            expect(item).toHaveProperty('body');
        }
    });

    test('/posts/101/comments GET', async ({ request }) => {
        const response = await request.get(`/posts/${postId}/comments`);
        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(Array.isArray(body)).toBeTruthy();
    });

    test('/comments?postId=8 GET', async ({ request }) => {
        const response = await request.get(`/comments?postId=${postId}`);
        expect(response.status()).toBe(200);

        const json = await response.json();
        expect(json.length).toBe(5);

        for (const item of json) {
            expect(item).toHaveProperty('postId');
            expect(item.postId).toBe(8);
            expect(item).toHaveProperty('id');
            expect(item).toHaveProperty('name');
            expect(item).toHaveProperty('email');
            expect(item).toHaveProperty('body');
        }
    });

    test('/comments?postId=101 GET', async ({ request }) => {
        const response = await request.get(`/comments?postId=101`);
        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(Array.isArray(body)).toBeTruthy();
    });

    test('/posts POST', async () => {
        const response = await postsController.createPost(5, 'Test Title', 'Test Body');
        expect(response.status()).toBe(201);

        const body = await response.json();
        expect(body).toHaveProperty('title');
        expect(body.title).toContain('Test Title');
    });

    test('/posts/8 PUT', async () => {
        const response = await postsController.updatePost(5, 'Test Title', 'Test Body', 8);
        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(body).toHaveProperty('title');
        expect(body.title).toContain('Test Title');
    });

    test('/posts PUT', async ({ request }) => {
        const response = await request.put('/posts');
        expect(response.status()).toBe(404);
    });

    test('/posts/8 DELETE', async ({ request }) => {
        const response = await request.delete(`/posts/${postId}`);
        expect(response.status()).toBe(200);
    });

    test('/posts DELETE', async ({ request }) => {
        const response = await request.delete('/posts');
        expect(response.status()).toBe(404);
    });
});