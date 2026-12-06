
const test = require('node:test');
const assert = require('node:assert');
const request = require('supertest');

const app = require('../server');

// Test 1: Home page
test('Home page returns successfully', async () => {
    const response = await request(app).get('/');

    assert.strictEqual(response.status, 200);
    assert.match(response.headers['content-type'], /text\/html/);
});

// Test 2: Health check
test('Health check returns OK', async () => {
    const response = await request(app).get('/api/health');

    assert.strictEqual(response.status, 200);
    assert.strictEqual(response.body.status, 'OK');
    assert.ok(response.body.timestamp);
});

// Test 3: Unknown route
test('Unknown route returns 404', async () => {
    const response = await request(app).get('/unknown');

    assert.strictEqual(response.status, 404);
    assert.strictEqual(response.body.error, 'Not Found');
});
