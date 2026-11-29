import { eventRepository } from "./event.repository";
import { CreateEventInput } from "./event.validation";


const createEvent = async (payload: CreateEventInput, id: number) => {
    const result = await eventRepository.createEvent(payload, id);
    return result
}

const getAllEvent = async (search?:string) => {
    const result = await eventRepository.getAllEvent(search);
    return result
}
const getSingleEvent = async (id:string) => {
    const result = await eventRepository.getSingleEvent(id);
    return result
}

export const eventService = {
    createEvent,
    getAllEvent,
    getSingleEvent

}