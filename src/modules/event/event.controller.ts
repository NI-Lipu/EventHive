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
        console.log(typeof req.params.id);
        
        return res.status(200).json({
            "success": true,
            "message": "Event retrieved successfully",
            "data": result
        })
    } catch (error) {
        next(error);
    }
}

export const eventController = {
    createEvent,
    getAllEvent,
    getSingleEvent,


}