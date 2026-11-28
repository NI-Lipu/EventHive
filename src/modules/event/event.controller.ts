import { NextFunction, Request, Response } from 'express';
import { eventService } from './event.service';
import { CreateEventInput } from './event.validation';


const createEvent = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await eventService.createEvent(req.body as CreateEventInput, req.user?.id as number);

        return res.status(201).json({
            "success": true,
            "message": "Event created successfully",
            "data": result
        })
    } catch (error) {
        next(error)
    }
}

export const eventController = {
    createEvent,

}