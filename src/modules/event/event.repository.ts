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

const isExistEvent = async (id: string) => {
    const result = await pool.query(`
    SELECT * FROM events
    WHERE events.id=$1
    `, [id]);
    return result.rows;
}

const getSingleEvent = async (id: string) => {
    const result = await pool.query(`
    SELECT * FROM events
    INNER JOIN users
    ON events.organizer_id=users.id
    WHERE events.id=$1
    `, [id]);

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

const updateEvent = async (payload: any, id: string, availableSeats: number) => {
    const { title, description, category, date, location, total_seats, price } = payload

    const result = await pool.query(`
        UPDATE events
        SET
        title=COALESCE($1, title),
        description=COALESCE($2, description),
        category=COALESCE($3, category),
        date=COALESCE($4, date),
        location=COALESCE($5, location),
        total_seats=COALESCE($6, total_seats),
        price=COALESCE($7, price),
        available_seats=COALESCE($8, available_seats),
        updated_at=NOW()
        WHERE id=$9 RETURNING *
        `, [title ?? null, description ?? null, category ?? null, date ?? null, location ?? null, total_seats ?? null, price ?? null, availableSeats, id]);
    return result.rows[0];
}

const confirmedBooking = async (id: string) => {
    const result = await pool.query(`
    SELECT * FROM bookings
    WHERE bookings.event_id=$1
    `, [id]);
    return result.rows
}

const deleteEvent = async (id: string) => {
    await pool.query(`
    DELETE FROM events WHERE id=$1
    `, [id]);
    return null;
}
const deleteCancelledBookings = async (id: string) => {
    await pool.query(`
    DELETE FROM bookings WHERE id=$1
    `, [id]);
}

export const eventRepository = {
    createEvent,
    getAllEvent,
    isExistEvent,
    getSingleEvent,
    updateEvent,
    deleteEvent,
    confirmedBooking,
    deleteCancelledBookings

}