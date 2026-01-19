# Shopping List API

A simple REST API built with Express.js to practice backend development and automated testing.

## What This Project Does

This is a shopping list API where you can add, view, update, and delete items. I built it to get comfortable with Express routing and to learn how to write proper unit tests with Jest and Supertest.

## Tech Stack

- Express.js 5.1.0
- Jest 30.2.0 (for testing)
- Supertest 7.1.4 (for testing API endpoints)
- Node.js

## API Endpoints

| Method | Endpoint | What it does |
|--------|----------|-------------|
| `GET` | `/items` | Get all items |
| `GET` | `/items/:name` | Get one specific item |
| `POST` | `/items` | Add a new item |
| `PATCH` | `/items/:name` | Update an item |
| `DELETE` | `/items/:name` | Delete an item |

## Example Usage

**Add an item:**
```bash
POST /items
{
  "name": "popsicle",
  "price": 1.45
}
```

**Get a specific item:**
```bash
GET /items/popsicle

Returns:
{
  "item": {
    "name": "popsicle",
    "price": 1.45
  }
}
```

## Testing

I wrote tests for all the routes to make sure everything works correctly. The tests cover:
- Getting all items (including when the list is empty)
- Adding new items
- Finding items by name
- Handling 404 errors when an item doesn't exist
- Updating items
- Deleting items

Run the tests:
```bash
npm test
```

All 6 tests pass! This was my first time writing comprehensive tests for an API, and it really helped me understand how testing makes your code more reliable.

## Installation & Setup

1. Clone this repo
2. Run `npm install` to install dependencies
3. Run `npm start` to start the server on port 3000
4. Use Postman, Thunder Client, or curl to test the endpoints

## Why In-Memory Data?

I used a simple array instead of a database for this project because:
- It makes the tests run super fast
- No need to set up MongoDB or PostgreSQL just to practice Express routing
- Anyone can clone and run this immediately without configuration

For projects with real databases, check out my [MediSchedule](link-to-medischedule) capstone - that one uses MongoDB Atlas for data persistence.

## Project Structure

```
expressshoppinglist/
├── app.js              # Main Express app setup
├── server.js           # Starts the server
├── fakeDb.js           # In-memory array for storing items
├── routes/
│   └── items.js        # All the route handlers
├── tests/
│   └── items.test.js   # Jest tests
└── package.json
```

## What I Learned

- How to set up Express routing with separate route files
- Writing unit tests with Jest and Supertest
- Using `beforeEach()` to reset data between tests
- Proper HTTP status codes (200, 201, 404)
- How to structure a Node.js project

## Future Plans

If I expand this project, I'd like to:
- Connect it to a real database (MongoDB or PostgreSQL)
- Add validation for the input data
- Add authentication so each user has their own shopping list
- Deploy it to Render or Railway

