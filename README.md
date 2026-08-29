# Real-Time Chat Application

A beginner-friendly real-time chat application built for a Node.js/Express assignment.

## Features
- Node.js and Express server
- MongoDB + Mongoose database integration
- User registration and login
- Password hashing with bcrypt
- Real-time chat with Socket.io
- Chat messages stored in MongoDB
- Mocha and Chai tests
- Simple responsive frontend

## Requirements
- Node.js 18+
- MongoDB Atlas account or local MongoDB
- VS Code recommended

## Setup

1. Clone/download the repository.
2. Open the project folder in VS Code.
3. Run:

```bash
npm install
```

4. Rename `.env.example` to `.env`.
5. Put your MongoDB connection string in `MONGODB_URI`.

Example:

```env
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster.mongodb.net/realtime_chat
PORT=3000
```

6. Start:

```bash
npm start
```

7. Open `http://localhost:3000`.

## Testing

Run:

```bash
npm test
```

## Assignment Concepts Covered

### 1. Node.js Architecture
Node.js uses the V8 JavaScript engine and an event-driven, non-blocking I/O model. This makes it suitable for applications with many concurrent connections.

### 2. Express.js
Express provides routing and middleware for the web server and REST APIs.

### 3. MongoDB
MongoDB stores users and chat messages as documents. Mongoose provides schemas and database interaction.

### 4. Socket.io
Socket.io maintains a persistent connection between browser and server and broadcasts messages in real time.

### 5. Testing
Mocha executes the tests and Chai provides readable assertions.

## GitHub Submission

After uploading the project to GitHub, submit the repository URL in the assignment.

## Author
Ashwin Chauhan
CSE, SLRTCE
