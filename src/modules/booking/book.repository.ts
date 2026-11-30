import { pool } from "../../config/db";


const isExistEvent = async (id: string) => {
    const result = await pool.query(`
    SELECT * FROM events
    WHERE events.id=$1
    `, [id]);
    return result.rows;
}

const bookEvent = async (payload: any, userId: string, totalPrice: number) => {

    const result = await pool.query(`
        INSERT INTO bookings(event_id, attendee_id, tickets_booked, total_price)
        VALUES($1, $2, $3, $4)
        RETURNING *
        `, [payload.event_id, userId, payload.tickets_booked, totalPrice]);

    return result.rows[0]
}

const decreaseEventAvailableTickets = async (id: string, availableSeats: number) => {
    await pool.query(`
    UPDATE events
    SET
    available_seats=COALESCE($1, available_seats)
    WHERE events.id=$2
    `, [availableSeats, id]);
}

const getUserBooking = async (userId: string) => {

    const result = await pool.query(`
    SELECT
    bookings.id AS booking_id,
    bookings.event_id,
    events.title,
    events.date,
    events.location,
    bookings.tickets_booked,
    bookings.total_price,
    bookings.status,
    bookings.created_at AS booking_created_at
    FROM bookings
    INNER JOIN events
    ON bookings.event_id = events.id
    WHERE bookings.attendee_id = $1
    ORDER BY bookings.created_at DESC;
    `, [userId]);

    const datas = result.rows;

    return datas.map(data => {
        const {booking_id, event_id, title, date, location, tickets_booked, total_price, status, booking_created_at} = data;

        return {
            id: booking_id,
            event: {
                id: event_id,
                title: title,
                date: date,
                location: location,
            },
            tickets_booked: tickets_booked,
            total_price: total_price,
            status: status,
            created_at: booking_created_at
        };
    });

}

const isExistBooking = async (id: string) => {
    const result = await pool.query(`
    SELECT * FROM bookings
    WHERE bookings.id=$1
    `, [id]);
    return result.rows;
}

const cancelBooking = async (bookingID: string) => {
    // const result = await pool.query(`
    //     UPDATE bookings
    //     SET
    //     status=COALESCE($1, status),
    //     updated_at=NOW()
    //     WHERE id=$2
    //     RETURNING *
    //     `, ["cancelled", bookingID]);
    // return result.rows[0];

}

export const bookRepository = {
    bookEvent,
    decreaseEventAvailableTickets,
    isExistEvent,
    getUserBooking,
    isExistBooking,
    cancelBooking,
}