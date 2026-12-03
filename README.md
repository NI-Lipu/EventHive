# EventHive API (Backend API)

A RESTful backend for managing community events and ticket bookings. EventHive provides user authentication, role-based event management, seat inventory management, and booking cancellation through a modular Express.js and TypeScript architecture.

<p align="center">
  <strong>Node.js · TypeScript · Express 5 · PostgreSQL · JWT · Zod</strong>
</p>

---

## Project Links

| Resource | Link |
|---|---|
| Live API: | [EventHive Live API](https://event-hive-beta.vercel.app/) |
| GitHub Repository: | [EventHive GitHub Ropo](https://github.com/NI-Lipu/EventHive) |
| Interview Video: |[Google Drive Link](https://drive.google.com/file/d/1gX0hkkmJ61QthExcKtlKttLWI2OrKalz/view?usp=drivesdk)  |



## Features

- User registration and login with hashed passwords.
- JWT-based authentication for protected endpoints.
- Role-based access control for `attendee` and `organizer` users.
- Create, view, search, update, and delete events.
- Search events by title or description using case-insensitive partial matching.
- Book multiple tickets while checking event availability.
- Automatic booking price calculation and seat inventory updates.
- View the authenticated user's booking history.
- Cancel a booking and return its tickets to the event's available seat count.
- Centralized error handling and request validation.
- Parameterized PostgreSQL queries to help prevent SQL injection.

## Technology Stack

| Technology | Purpose |
|---|---|
 Node.js (22.x or 24.x)  JavaScript runtime 
| TypeScript | Strictly typed application code |
| Express.js 5.x | REST API framework |
| PostgreSQL | Relational database |
| pg | PostgreSQL connection pool and database queries |
| bcrypt | Password hashing |
| jsonwebtoken | JWT creation and verification |
| zod | Request validation |

## Architecture and Project Structure

The codebase follows a feature-based, layered architecture. Each feature separates routing, request handling, business logic, and database access.

**Request flow:** `route → middleware → controller → service → repository → PostgreSQL`.

```text
EventHive/
├── src/
│   ├── app.ts
│   ├── server.ts
│   │
│   ├── config/
│   │   ├── db.ts
│   │   ├── index.ts
│   │   └── initDb.ts
│   │
│   ├── middleware/
│   │   ├── auth.ts
│   │   ├── globalErrorHandler.ts
│   │   └── validationHandler.ts
│   │
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.repository.ts
│   │   │   ├── auth.routes.ts
│   │   │   ├── auth.service.ts
│   │   │   └── auth.validation.ts
│   │   │
│   │   ├── booking/
│   │   │   ├── book.controller.ts
│   │   │   ├── book.repository.ts
│   │   │   ├── book.routes.ts
│   │   │   ├── book.service.ts
│   │   │   └── book.validation.ts
│   │   │
│   │   └── event/
│   │       ├── event.controller.ts
│   │       ├── event.repository.ts
│   │       ├── event.routes.ts
│   │       ├── event.service.ts
│   │       └── event.validation.ts
│   │
│   ├── types/
│   │   └── express.d.ts
│   │
│   └── utils/
│       └── app-error.ts
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```


## User Roles and Permissions

| Action | Public | Attendee | Organizer |
|---|:---:|:---:|:---:|
| Register and log in | Yes | Yes | Yes |
| Browse and search events | Yes | Yes | Yes |
| Book tickets | No | Yes | Yes, except own events |
| View own bookings | No | Yes | Yes |
| Cancel own bookings | No | Yes | Yes |
| Create events | No | No | Yes |
| Update own events | No | No | Yes |
| Delete own events | No | No | Yes |

## Database Overview

EventHive uses three relational tables:

### `users`

| Column | Description |
|---|---|
| `id` | Primary key |
| `name` | User's display name |
| `email` | Required, unique login email |
| `password` | Hashed password; never returned in API responses |
| `role` | `attendee` or `organizer`; defaults to `attendee` |
| `created_at`, `updated_at` | Timestamps |

### `events`

| Column | Description |
|---|---|
| `id` | Primary key |
| `title`, `description` | Event information |
| `category` | Event category, such as `tech`, `music`, or `workshop` |
| `date` | Scheduled date and time |
| `location` | Venue or online location |
| `total_seats` | Total ticket capacity; greater than zero |
| `available_seats` | Remaining seats; between zero and `total_seats` |
| `price` | Per-ticket price; zero or greater |
| `organizer_id` | Foreign key referencing `users.id` |
| `created_at`, `updated_at` | Timestamps |

### `bookings`

| Column | Description |
|---|---|
| `id` | Primary key |
| `event_id` | Foreign key referencing `events.id` |
| `attendee_id` | Foreign key referencing `users.id` |
| `tickets_booked` | Number of tickets; greater than zero |
| `total_price` | Calculated as `tickets_booked × event.price` at booking time |
| `status` | `confirmed` or `cancelled`; defaults to `confirmed` |
| `created_at`, `updated_at` | Timestamps |

---

## Getting Started

### Prerequisites

Install the following before running the project:

- Node.js 22.x or 24.x
- npm
- A PostgreSQL database (NeonDB)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/NI-Lipu/EventHive.git
cd EventHive
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root and add the variables.
```env
PORT=5000
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
```

### 4. Initialize the database

Make sure `DATABASE_URL` points to your PostgreSQL database. The application includes database initialization code under `src/config/`.

### 5. Run the development server

```bash
npm run dev
```
---

# API Endpoints

| # | Method | Endpoint | Access |
|---:|---|---|---|
| 1 | `POST` | `/api/v1/auth/signup` | Public |
| 2 | `POST` | `/api/v1/auth/login` | Public |
| 3 | `POST` | `/api/v1/events` | Organizer |
| 4 | `GET` | `/api/v1/events` | Public |
| 5 | `GET` | `/api/v1/events/:id` | Public |
| 6 | `PATCH` | `/api/v1/events/:id` | Event-owning organizer |
| 7 | `DELETE` | `/api/v1/events/:id` | Event-owning organizer |
| 8 | `POST` | `/api/v1/bookings` | Authenticated user |
| 9 | `GET` | `/api/v1/bookings` | Authenticated user |
| 10 | `PATCH` | `/api/v1/bookings/:id/cancel` | Booking owner |

---

## Common Response Formats

### Success

```json
{
  "success": true,
  "message": "Operation description",
  "data": {}
}
```

### Error

Validation errors use this structure:

```json
{
  "success": false,
  "message": "Validation Error",
  "errors": [
    {
      "field": "tickets_booked",
      "message": "Must be at least 1"
    }
  ]
}
```

Business-rule errors may return a clear message without an `errors` array:

```json
{
  "success": false,
  "message": "Insufficient available seats for this event"
}
```

---

## Business Rules

- Every new user has the `attendee` role unless `organizer` is explicitly supplied during registration.
- Passwords are stored as bcrypt hashes and are never returned by the API.
- All protected endpoints require a valid JWT. The token payload contains `id` and `role`.
- A missing, malformed, expired, or invalid token results in `401 Unauthorized`.
- A valid token without the required role or ownership results in `403 Forbidden`.
- For resource routes, check whether the resource exists before checking ownership/permission.
- New events start with `available_seats` equal to `total_seats`.
- A booking's total price is calculated from the event price at booking time.
- Booking a ticket decreases available seats; cancelling a valid booking restores those seats.
- Updating an event's price does not change the price of existing bookings.
- An event cannot be deleted while it has confirmed bookings.
- An event's available seats must never be negative or greater than its total seats.
- `created_at` and `updated_at` are maintained by the database/application; `updated_at` changes whenever a record is updated.

## HTTP Status Codes

| Status | Meaning | Typical use in EventHive |
|---:|---|---|
| `200` | OK | Successful GET, PATCH, and DELETE operations |
| `201` | Created | Successful signup, event creation, or booking creation |
| `400` | Bad Request | Validation failure, invalid input, insufficient seats, past event, or prohibited deletion |
| `401` | Unauthorized | Missing, expired, malformed, or invalid JWT |
| `403` | Forbidden | Wrong role, own-event booking, or resource ownership failure |
| `404` | Not Found | Requested event or booking does not exist |
| `409` | Conflict | Duplicate email or booking already cancelled |
| `500` | Internal Server Error | Unexpected server or database failure |


## Author

**Niamul Islam Lipu**  
GitHub: [GITHUB_PROFILE_URL](https://github.com/NI-Lipu)

---
