
const test = require('node:test');
const assert = require('node:assert');
const request = require('supertest');

const app = require('../server');

test('Home page returns welcome message', async () => {
    const response = await request(app).get('/');

    assert.strictEqual(response.status, 200);
    assert.strictEqual(response.body.message, 'Welcome to Express Server');
});

test('Health check returns OK', async () => {
    const response = await request(app).get('/api/health');

    assert.strictEqual(response.status, 200);
    assert.strictEqual(response.body.status, 'OK');
    assert.ok(response.body.timestamp);
});

test('Unknown route returns 404', async () => {
    const response = await request(app).get('/unknown');

    assert.strictEqual(response.status, 404);
    assert.strictEqual(response.body.error, 'Not Found');
});
