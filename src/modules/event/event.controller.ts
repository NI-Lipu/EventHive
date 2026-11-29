import { NextFunction, Request, Response } from 'express';
import { eventService } from './event.service';
import { CreateEventInput } from './event.validation';
import { AppError } from '../../utils/app-error';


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

//Get All Event
const getAllEvent = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await eventService.getAllEvent(req?.query?.search as string);


        return res.status(200).json({
            "success": true,
            "message": "Events retrieved successfully",
            "data": result
        })
    } catch (error) {
        next(error)
    }
}

//Get Single Event
const getSingleEvent = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await eventService.getSingleEvent(req.params.id as string);

        return res.status(200).json({
            "success": true,
            "message": "Event retrieved successfully",
            "data": result
        })
    } catch (error) {
        next(error);
    }
}
//Update Event
const updateEvent = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const payload = req.body;
        if (Object.keys(payload).length === 0) {
            throw new AppError(400, "At least one field is required to update the event.")
        }

        const result = await eventService.updateEvent(payload as any, req.params.id as string);

        return res.status(200).json({
            "success": true,
            "message": "Event updated successfully",
            "data": result
        })
    } catch (error) {
        next(error);
    }
}
//Delete Event
const deleteEvent = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await eventService.deleteEvent(req.params.id as string, req.user?.id as string);

        return res.status(200).json({
            "success": true,
            "message": "Event deleted successfully",
            "data": null
        })
    } catch (error) {
        next(error);
    }
}

export const eventController = {
    createEvent,
    getAllEvent,
    getSingleEvent,
    updateEvent,
    deleteEvent,
}