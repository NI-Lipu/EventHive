import { Router } from "express";
import auth from "../../middleware/auth";
import { bookController } from "./book.controller";


const router = Router()

router.post("/", auth("attendee", "organizer"), bookController.bookEvent);
router.get("/", auth("attendee", "organizer"), bookController.getUserEvent);

export const bookRoute = router;