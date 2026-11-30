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

const getUserEvent = async (userId: string) => {

    const result = await pool.query(`
    SELECT * FROM bookings
    INNER JOIN events
    ON bookings.event_id=events.id
    WHERE bookings.attendee_id=$1
    ORDER BY bookings.created_at DESC
    `, [userId]);

    const datas = result.rows;

    return datas.map(data => {
        const { id, event_id, title, date, location, tickets_booked, total_price, status, created_at } = data;
        const result = {
            id: id,
            event: {
                id: event_id,
                title: title,
                date: date,
                location: location
            },
            tickets_booked: tickets_booked,
            total_price: total_price,
            status: status,
            created_at: created_at
        }
        return result;
    })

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
    isExistEvent,
    getUserEvent,
    isExistBooking,
    cancelBooking,
}