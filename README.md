# 📝 Todo API (Express • ES Module • Joi)

## REST API sederhana untuk **Todo List** menggunakan **Express.js**,

## Features

- Create, Read, Update, Delete Todo
- Filter todo berdasarkan status (`pending` / `done`)
- Validasi request menggunakan **Joi**
- In-memory storage (tanpa database)
- Global error handling
- Logging middleware

---

## Tech Stack

- **Node.js**
- **Express.js**
- **Joi** (request validation)
- **Jest + Supertest** (unit testing)
- **ES Module (type: module)**

---

## Project Structure

```
src/
├─ app.js
├─ server.js
├─ routes/
│  └─ todo.js
├─ services/
│  └─ todo.js
├─ validations/
│  └─ todo.js
├─ store/
│  └─ todo.js
└─ middlewares/
   ├─ logger.js
   └─ error.js

tests/
└─ todo.test.js
```

---

## Run Application

```bash
npm install
npm start
```

Server berjalan di:

```
http://localhost:3000
```

---

## Run Tests

```bash
npm test
```

---

## API Endpoints

### Create Todo

**POST** `/todos`

```json
{
  "title": "Belajar interview",
  "status": "pending"
}
```

### Get All Todos

**GET** `/todos`  
Filter:

```
/todos?status=done
```

### Update Todo Status

**PATCH** `/todos/:id`

```json
{
  "status": "done"
}
```

### Delete Todo

**DELETE** `/todos/:id`

---

## Response Format

```json
{
  "success": true,
  "data": {},
  "message": "Success"
}
```

---

## Author

Ahmad Alif Sofian
