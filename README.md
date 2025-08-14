# Book Manager App

A full-stack book management application built with **React** (frontend) and **Express.js** (backend).  
It allows you to add books manually, add a random book from a local array, or fetch a random book from a local API.  
Added books can be filtered by different criteria.

---

## Features

- **Add Books Manually** — enter title, author.
- **Add Random Book from Local Array** — instantly get a random book without API calls.
- **Add Random Book from Local API** — fetch a random book from the backend server.
- **Filter Books** — search by title, author, or favorites.
- **Pagination** — browse books with an easy-to-use paginator.

---

## Installation

### 1. Clone the repository

```bash
git clone <your-repo-url>
```

### 2. Install dependencies for the frontend

```bash
cd frontend
npm install
```

### 3. Install dependencies for the backend (API)

```bash
cd ../api
npm install
```

## Running the Project

### 1. Start the backend server

In the api folder:

```bash
npm start # start normally
```

# OR

```bash
npm run dev # start with hot reload using nodemon
```

### 2. Start the frontend

In the frontend folder:

```bash
npm start
```

The app will run at http://localhost:3000
The API will run at http://localhost:4000 (or whichever port is set in your server).
