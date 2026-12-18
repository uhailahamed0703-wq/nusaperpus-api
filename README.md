# NusaPerpus API

A RESTful API for managing books, library members, and book loans. Built using Node.js, Express.js, Prisma ORM, and MySQL.

## Technologies Used

- Node.js
- Express.js
- Prisma ORM
- MySQL
- JavaScript
- Zod (Request Validation)

## Features

### Book Management
- Get all books
- Get a book by ID
- Create a new book
- Update an existing book

### Member Management
- Get all members
- Get a member by ID
- Register a new member
- Update member details

### Loan Management
- Get all loans
- Get a loan by ID
- Create a new loan
- Update a loan's return date

## Project Structure

```text
nusaperpus-api/
├── prisma/
│   ├── migrations/
│   └── schema.prisma
├── src/
│   ├── lib/
│   ├── routes/
│   ├── controllers/
│   ├── services/
│   ├── validators/
│   ├── middlewares/
│   ├── utils/
│   ├── app.js
│   └── server.js
├── .gitignore
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/nusaperpus-api.git
cd nusaperpus-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the MySQL database

Create a database named `nusaperpus` using MySQL Workbench.

```sql
CREATE DATABASE nusaperpus;
```

### 4. Configure environment variables

Create a `.env` file in the project root directory.

Add your MySQL connection URL:

```env
DATABASE_URL="mysql://root:YOUR_PASSWORD@127.0.0.1:3306/nusaperpus"
```

Replace `YOUR_PASSWORD` with your MySQL password.

### 5. Run database migrations

```bash
npx prisma migrate dev
```

### 6. Start the development server

```bash
npm run dev
```

The API will run at:

```text
http://localhost:3000
```

## API Endpoints

### Books

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/books` | Get all books |
| GET | `/api/books/:id` | Get book by ID |
| POST | `/api/books` | Create a book |
| PUT | `/api/books/:id` | Update a book |

### Members

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/members` | Get all members |
| GET | `/api/members/:id` | Get member by ID |
| POST | `/api/members` | Create a member |
| PUT | `/api/members/:id` | Update a member |

### Loans

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/loans` | Get all loans |
| GET | `/api/loans/:id` | Get loan by ID |
| POST | `/api/loans` | Create a loan |
| PUT | `/api/loans/:id` | Update a loan's return date |

## Example Request Bodies

### Create a Book

```json
{
  "isbn": "9781234567890",
  "title": "Introduction to Programming",
  "author": "John Smith",
  "stock": 10
}
```

### Create a Member

```json
{
  "name": "Alice Johnson",
  "email": "alice@example.com"
}
```

### Create a Loan

```json
{
  "bookId": 1,
  "memberId": 1
}
```

### Update a Loan

```json
{
  "returnedAt": "2026-12-18T10:00:00.000Z"
}
```

## Error Handling

The API includes centralized error handling and request validation.

- `200 OK` – Request successful
- `201 Created` – Resource created successfully
- `400 Bad Request` – Validation failed
- `404 Not Found` – Resource not found
- `409 Conflict` – Duplicate or relational conflict
- `500 Internal Server Error` – Unexpected server error

## Testing

API endpoints can be tested using Postman.

## Database

The application uses MySQL with Prisma ORM to manage the following models:

- Book
- Member
- Loan