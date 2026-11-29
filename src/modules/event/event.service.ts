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
    if (!isExistEvent) {
        throw new AppError(404, "Event not found");
    }

    const result = await eventRepository.getSingleEvent(id);
    return result
}
const updateEvent = async (payload: any, id: string) => {
    const eventId = Number(id);
    if (!Number.isInteger(eventId) || eventId <= 0) {
        throw new AppError(400, "Invalid event ID")
    }

    const isExistEvent = await eventRepository.isExistEvent(id);
    if (!isExistEvent) {
        throw new AppError(404, "Event not found");
    }

    const result = await eventRepository.updateEvent(payload, id);
    return result
}

export const eventService = {
    createEvent,
    getAllEvent,
    getSingleEvent,
    updateEvent

}