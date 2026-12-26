# PRODIGY_BD_04 – Redis Caching

## Project Overview

This project implements Redis caching in a Node.js and Express REST API to improve application performance and reduce repeated database queries.

It uses MySQL for persistent data storage, Prisma ORM for database operations, and Redis for temporary caching.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- MySQL
- Prisma ORM
- Redis
- JSON Web Token (JWT)
- bcrypt
- Postman

## Features

- Redis connection and configuration
- Store and retrieve data using Redis
- Cache-Aside caching strategy
- Retrieve users from Redis cache
- Fetch users from MySQL on cache miss
- 60-second cache expiration
- Cache invalidation after user registration
- Cache invalidation after user updates
- Cache invalidation after user deletion
- User authentication using JWT
- Password hashing using bcrypt
- Role-based authorization

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/redis/test | Test Redis connection |
| GET | /api/users | Get all users with Redis caching |
| PUT | /api/users/:id | Update a user |
| DELETE | /api/users/:id | Delete a user |
| POST | /api/auth/register | Register a user |
| POST | /api/auth/login | Login |
| GET | /api/auth/profile | Get authenticated profile |
| GET | /api/admin/dashboard | Admin dashboard |

## Caching Strategy

The project follows the Cache-Aside pattern:

1. Check Redis for the requested users data.
2. If cached data exists, return it directly.
3. If data is not cached, fetch it from MySQL.
4. Store the fetched data in Redis with a 60-second expiration.
5. Invalidate the users cache whenever a user is registered, updated, or deleted.

## Installation

Install dependencies:

    npm install

Generate Prisma Client:

    npx prisma generate

Configure the .env file with your MySQL, JWT, and Redis credentials.

Run database migrations if setting up a fresh database:

    npx prisma migrate deploy

Start the server:

    node src/server.js

Server URL: http://localhost:5000

## Environment Variables

Configure the following variables in your .env file:

- DATABASE_URL
- DATABASE_HOST
- DATABASE_PORT
- DATABASE_USER
- DATABASE_PASSWORD
- DATABASE_NAME
- JWT_SECRET
- JWT_EXPIRES_IN
- REDIS_USERNAME
- REDIS_PASSWORD
- REDIS_HOST
- REDIS_PORT

Never upload your .env file or expose your credentials on GitHub.

## Testing

All API endpoints were tested using Postman.

Verified:

- Redis connection
- Cache miss and cache hit
- Cache expiration configuration
- Cache invalidation after registration
- Cache invalidation after updating users
- Cache invalidation after deleting users
- JWT authentication
- Role-based authorization

## Learning Outcome

Learned how to integrate Redis with a Node.js backend, implement the Cache-Aside pattern, reduce repeated database queries, and maintain cache consistency through cache invalidation.

## Internship

Prodigy InfoTech – Backend Web Development Internship

Task 4: Redis Caching