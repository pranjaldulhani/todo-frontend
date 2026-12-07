# Todo Frontend (Fetch API)

A simple frontend with a form that sends a POST request to the Todo REST API and updates the table.

## Tech Stack
- HTML, CSS, JavaScript (fetch API)
- Backend: Spring Boot Todo CRUD API

## Features
- Add a new todo using a form (POST /api/todos)
- JSON payload sent with fetch
- Table updates on successful response
- Error handling with messages shown to the user

## How to Run
1. Start the Spring Boot API on http://localhost:8080
2. Open index.html with Live Server
3. Enter a todo title and click "Add Todo"

## API Endpoint
POST http://localhost:8080/api/todos
Body: { "title": "Learn fetch", "completed": false }