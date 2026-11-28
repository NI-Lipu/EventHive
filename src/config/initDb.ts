import { pool } from "./db";


const createUsersTable =`
CREATE TABLE IF NOT EXISTS users(
id SERIAL PRIMARY KEY,
name VARCHAR(255) NOT NULL,
email VARCHAR(255) NOT NULL UNIQUE,
password VARCHAR(255) NOT NULL,
role VARCHAR(20) NOT NULL CHECK(role IN('attendee','organizer')) DEFAULT 'attendee',
created_at TIMESTAMP DEFAULT NOW(),
updated_at TIMESTAMP DEFAULT NOW()
)
`
const createEventsTable =`
CREATE TABLE IF NOT EXISTS events(
id SERIAL PRIMARY KEY,
title VARCHAR(300) NOT NULL,
description TEXT NOT NULL,
category VARCHAR(20) NOT NULL,
date TIMESTAMPTZ NOT NULL,
location TEXT NOT NULL,
total_seats INT NOT NULL CHECK(total_seats > 0),
available_seats INT NOT NULL CHECK(available_seats >= 0 AND available_seats <= total_seats),
price NUMERIC(10, 2) NOT NULL CHECK(price >= 0),
organizer_id INT NOT NULL REFERENCES users(id),
created_at TIMESTAMP DEFAULT NOW(),
updated_at TIMESTAMP DEFAULT NOW()
)
`

export const initDB = async () => {
    try {
        await pool.query(createUsersTable);
        await pool.query(createEventsTable)
    } catch (error) {
        console.error(error);

    }
}