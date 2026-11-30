import { NextFunction, Request, Response } from "express";
import { bookService } from "./book.service";


const bookEvent = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await bookService.bookEvent(req.body, req.user?.id as string);

        return res.status(201).json({
            "success": true,
            "message": "Tickets booked successfully",
            "data": result
        })
    } catch (error) {
        next(error);
    }
}

const getUserBooking = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await bookService.getUserBooking(req.user?.id as string);

        return res.status(200).json({
            "success": true,
            "message": "Bookings retrieved successfully",
            "data": result
        })
    } catch (error) {
        next(error);
    }
}

const cancelBooking = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userID=req.user?.id;
        const bookingID=req.params.id;     
        
        const result = await bookService.cancelBooking(userID as string, bookingID as string);

        return res.status(200).json({
            "success": true,
            "message": "Booking cancelled successfully",
            "data": result
        })
    } catch (error) {
        next(error);
    }
}

export const bookController = {
    bookEvent,
    getUserBooking,
    cancelBooking
}