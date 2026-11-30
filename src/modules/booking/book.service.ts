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

    const availableSeats = isExistEvent[0].available_seats - payload.tickets_booked;
    await bookRepository.updateEventAvailableTickets(payload.event_id as string, availableSeats as number)



    return result
}

const getUserBooking = async (userId: string) => {
    const result = await bookRepository.getUserBooking(userId);
    return result;
}

const cancelBooking = async (userId: string, bookingID: string) => {
    const checkBookingId = Number(bookingID);
    if (!Number.isInteger(checkBookingId) || checkBookingId <= 0) {
        throw new AppError(400, "Invalid booking ID")
    }

    const isExistBooking = await bookRepository.isExistBooking(bookingID);

    if (isExistBooking.length === 0) {
        throw new AppError(404, "Booking not fount");
    }

    if (isExistBooking[0].attendee_id !== userId) {
        throw new AppError(403, "You are not eligible to cancle this booking");
    }

    if (isExistBooking[0].status === "cancelled") {
        throw new AppError(409, "The booking has already cancelled");
    }

    const event = await bookRepository.isExistEvent(isExistBooking[0].event_id);
    const eventDate = new Date(event[0].date)
    const today = new Date()
    if (eventDate < today) {
        throw new AppError(400, "This event has already passed.");
    }

    
    const availableSeats = event[0].available_seats + isExistBooking[0].tickets_booked;
    

    const result = await bookRepository.cancelBooking(bookingID);
    
    await bookRepository.updateEventAvailableTickets(event[0].id, availableSeats)
    return result;
}

export const bookService = {
    bookEvent,
    getUserBooking,
    cancelBooking
}