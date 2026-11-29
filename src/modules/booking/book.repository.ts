import { pool } from "../../config/db";


const isExistEvent = async (id: string) => {
    const result = await pool.query(`
    SELECT * FROM events
    WHERE events.id=$1
    `, [id]);
    return result.rows;
}

const bookEvent = async (payload: any,userId:string,totalPrice:number) => {
    
    const result=await pool.query(`
        INSERT INTO bookings(event_id, attendee_id, tickets_booked, total_price)
        VALUES($1, $2, $3, $4)
        RETURNING *
        `,[payload.event_id,userId,payload.tickets_booked,totalPrice]);
    
    return result.rows[0]
}

export const bookRepository = {
    bookEvent,
    isExistEvent
}