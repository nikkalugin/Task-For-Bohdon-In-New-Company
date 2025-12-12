import { test, expect} from "@playwright/test";

test.describe('Users tests', () => {

    const userId = 4;

    const userData = {
        name: 'Leleka',
        username: 'Bograshowa',
        email: 'test@test.org',
        address: {
            street: 'Test Street',
            suite: 'Test suite',
            city: 'Test City',
            zipcode: '32132-567567',
            geo: { lat: '111', lng: '222' }
        },
        phone: '+380686942387',
        website: 'test.ua',
        company: {
            name: 'TEST COMPANY',
            catchPhrase: 'testing is a masterpiece',
            bs: 'privacy policy'
        }
    };

    test('/users GET', async ({ request }) => {
        const response = await request.get('/users');
        expect(response.status()).toBe(200);

        const json = await response.json();
        expect(json.length).toBe(10);
    });

    test('/users/4 GET', async ({ request }) => {
        const response = await request.get(`/users/${userId}`);
        expect(response.status()).toBe(200);

        const body = await response.json();
        console.log(body);
        expect(body.id).toBe(4);
        expect(body.name).toBe('Patricia Lebsack');
        expect(body).toHaveProperty('address.city');
    });

    test('/users/11 GET', async ({ request }) => {
        const response = await request.get('/users/11');
        expect(response.status()).toBe(404);
    });

    test('/users POST', async ({ request }) => {
        const response = await request.post('/users', {
            data: userData
        });
        expect(response.status()).toBe(201);

        const body = await response.json();
        expect(body).toHaveProperty('company.bs');
        expect(body.company.catchPhrase).toContain('masterpiece');
    });

    test('/users/4 PUT', async ({ request }) => {
        const response = await request.put(`/users/${userId}`, {
            data: userData
        });
        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(body.id).toBe(4);
        expect(body).toHaveProperty('company.bs');
        expect(body.company.catchPhrase).toContain('masterpiece');
    });

    test('/users PUT', async ({ request }) => {
        const response = await request.put('/posts');
        expect(response.status()).toBe(404);
    });

    test('/users/4 DELETE', async ({ request }) => {
        const response = await request.delete(`/users/${userId}`);
        expect(response.status()).toBe(200);
    });

    test('/users DELETE', async ({ request }) => {
        const response = await request.delete('/users');
        expect(response.status()).toBe(404);
    });
});