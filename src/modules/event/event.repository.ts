import { pool } from "../../config/db";
import { CreateEventInput } from "./event.validation";


const createEvent = async (payload: CreateEventInput, id: number) => {
    const { title, description, category, date, location, total_seats, price } = payload;

    const result = await pool.query(`
        INSERT INTO events(title, description, category, date, location, total_seats, available_seats, price, organizer_id)
        VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9)
        RETURNING *
        `, [title, description, category, date, location, total_seats, total_seats, price, id]);

    return result.rows[0];
}

const getAllEvent = async (search?: string) => {
    let query = `SELECT * FROM events`;

    const values: string[] = [];

    if (search) {
        query += ` WHERE title ILIKE $1 OR description ILIKE $1`;
        values.push(`%${search}%`);
    }

    query += ` ORDER BY created_at DESC`;

    const result = await pool.query(query, values);
    return result.rows
}

export const eventRepository = {
    createEvent,
    getAllEvent

}