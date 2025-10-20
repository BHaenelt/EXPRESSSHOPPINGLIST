// tests/items.test.js
const request = require('supertest');
const app = require('../app');
let items = require('../fakeDb');

// Clear items before each test
beforeEach(() => {
  items.length = 0;
});

// Test 1: GET /items returns empty array
test('GET /items returns empty array', async () => {
  const response = await request(app).get('/items');
  
  expect(response.statusCode).toBe(200);
  expect(response.body).toEqual([]);
});

// Test 2: POST /items adds new item
test('POST /items adds a new item', async () => {
  const newItem = { name: 'popsicle', price: 1.45 };
  
  const response = await request(app)
    .post('/items')
    .send(newItem);
  
  expect(response.statusCode).toBe(201);
  expect(response.body).toEqual({ added: newItem });
  expect(items.length).toBe(1);
});

// Test 3: GET /items/:name returns single item
test('GET /items/:name returns single item', async () => {
  items.push({ name: 'cheerios', price: 3.40 });
  
  const response = await request(app).get('/items/cheerios');
  
  expect(response.statusCode).toBe(200);
  expect(response.body).toEqual({ name: 'cheerios', price: 3.40 });
});

// Test 4: GET /items/:name returns 404 if not found
test('GET /items/:name returns 404 if not found', async () => {
  const response = await request(app).get('/items/notfound');
  
  expect(response.statusCode).toBe(404);
});

// Test 5: PATCH /items/:name updates item
test('PATCH /items/:name updates item', async () => {
  items.push({ name: 'popsicle', price: 1.45 });
  
  const response = await request(app)
    .patch('/items/popsicle')
    .send({ name: 'new popsicle', price: 2.45 });
  
  expect(response.statusCode).toBe(200);
  expect(response.body).toEqual({
    updated: { name: 'new popsicle', price: 2.45 }
  });
});

// Test 6: DELETE /items/:name deletes item
test('DELETE /items/:name deletes item', async () => {
  items.push({ name: 'popsicle', price: 1.45 });
  
  const response = await request(app).delete('/items/popsicle');
  
  expect(response.statusCode).toBe(200);
  expect(response.body).toEqual({ message: 'Deleted' });
  expect(items.length).toBe(0);
});