import { AppError } from "../../utils/app-error";
import { bookRepository } from "./book.repository";


const bookEvent = async (payload: any, userId: string) => {
    const isExistEvent = await bookRepository.isExistEvent(payload.event_id)
    if (isExistEvent.length === 0) {
        throw new AppError(404, "Event not fount");
    }

    if (isExistEvent[0].organizer_id === userId) {
        throw new AppError(403, "You can not book your own events.");
    }

    const eventDate = new Date(isExistEvent[0].date)
    const today = new Date()
    if (eventDate < today) {
        throw new AppError(400, "This event has already passed.");
    }

    if (isExistEvent[0].available_seats < payload.tickets_booked) {
        throw new AppError(400, "There is no seats available.");
    }

    const totalPrice = Number(isExistEvent[0].price) * payload.tickets_booked;




    const result = await bookRepository.bookEvent(payload, userId, totalPrice);
    return result
}

const getUserEvent = async (userId: string) => {
    const result = await bookRepository.getUserEvent(userId);
    return result;
}

export const bookService = {
    bookEvent,
    getUserEvent
}