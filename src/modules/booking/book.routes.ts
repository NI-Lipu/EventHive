import { Router } from "express";
import auth from "../../middleware/auth";
import { bookController } from "./book.controller";


const router = Router()

router.post("/", auth("attendee", "organizer"), bookController.bookEvent);
router.get("/", auth("attendee", "organizer"), bookController.getUserBooking);
router.patch("/:id/cancel", auth("attendee", "organizer"), bookController.cancelBooking);

export const bookRoute = router;