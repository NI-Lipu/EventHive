import { AppError } from "../../utils/app-error";
import { eventRepository } from "./event.repository";
import { CreateEventInput } from "./event.validation";


const createEvent = async (payload: CreateEventInput, id: number) => {
    const result = await eventRepository.createEvent(payload, id);
    return result
}

const getAllEvent = async (search?: string) => {
    const result = await eventRepository.getAllEvent(search);
    return result
}

const getSingleEvent = async (id: string) => {
    const eventId = Number(id);
    if (!Number.isInteger(eventId) || eventId <= 0) {
        throw new AppError(400, "Invalid event ID")
    }

    const isExistEvent = await eventRepository.isExistEvent(id);

    if (isExistEvent.length === 0) {
        throw new AppError(404, "Event not found");
    }

    const result = await eventRepository.getSingleEvent(id);
    return result
}

const updateEvent = async (payload: any, id: string, organizerId: string) => {
    if (!payload || Object.keys(payload).length === 0) {
        throw new AppError(400, "At least one field is required to update the event.")
    }

    const eventId = Number(id);
    if (!Number.isInteger(eventId) || eventId <= 0) {
        throw new AppError(400, "Invalid event ID")
    }

    const isExistEvent = await eventRepository.isExistEvent(id);
    if (isExistEvent.length === 0) {
        throw new AppError(404, "Event not found");
    }

    if (isExistEvent[0].organizer_id !== organizerId) {
        throw new AppError(403, "You are not eligible to update this event.");
    }


    if (payload.total_seats) {
        const soldSeats = isExistEvent[0].total_seats - isExistEvent[0].available_seats;
        const availableSeats = payload.total_seats - soldSeats;
        if (availableSeats < 0) {
            throw new AppError(400, "Total seats cannot be less than the number of already booked seats")
        }
        const result = await eventRepository.updateEvent(payload, id, availableSeats);
        return result
    }


    const result = await eventRepository.updateEvent(payload, id, isExistEvent[0].available_seats);
    return result
}

const deleteEvent = async (id: string, userId: string) => {
    const eventId = Number(id);
    if (!Number.isInteger(eventId) || eventId <= 0) {
        throw new AppError(400, "Invalid event ID")
    }

    const isExistEvent = await eventRepository.isExistEvent(id);
    if (isExistEvent.length === 0) {
        throw new AppError(404, "Event not found");
    }

    if (isExistEvent[0].organizer_id !== userId) {
        throw new AppError(403, "You are not eligible to delete this event");
    }

    const bookings = await eventRepository.confirmedBooking(id as string);
    const statusArr = bookings.map(booking => booking.status)
    if (statusArr.includes("confirmed")) {
        throw new AppError(400, "Cannot delete event because it has confirmed bookings")
    }

    await eventRepository.deleteCancelledBookings(id as string);
    await eventRepository.deleteEvent(id);

}

export const eventService = {
    createEvent,
    getAllEvent,
    getSingleEvent,
    updateEvent,
    deleteEvent,

}