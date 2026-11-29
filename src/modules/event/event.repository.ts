import { pool } from "../../config/db";
import { AppError } from "../../utils/app-error";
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

const getSingleEvent = async (id: string) => {
    const eventId = Number(id);
    if (!Number.isInteger(eventId) || eventId <= 0) {
        throw new AppError(400, "Invalid event ID")
    }

    const result = await pool.query(`
    SELECT * FROM events
    INNER JOIN users
    ON events.organizer_id=users.id
    WHERE events.id=$1
    `, [id]);

    if (result.rowCount === 0) {
        throw new AppError(404, "Event not found");
    }

    const { title, description, category, date, location, total_seats, available_seats, price, organizer_id, name, email, created_at, updated_at } = result.rows[0];
    const data = {
        "id": id,
        "title": title,
        "description": description,
        "category": category,
        "date": date,
        "location": location,
        "total_seats": total_seats,
        "available_seats": available_seats,
        "price": price,
        "organizer_id": organizer_id,
        "organizer": {
            "id": organizer_id,
            "name": name,
            "email": email
        },
        "created_at": created_at,
        "updated_at": updated_at
    }
    return data;
}

export const eventRepository = {
    createEvent,
    getAllEvent,
    getSingleEvent

}