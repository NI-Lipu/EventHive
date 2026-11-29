import { Router } from "express";
import auth from "../../middleware/auth";
import { eventController } from "./event.controller";
import { validationHandler } from "../../middleware/validationHandler";
import { eventValidation } from "./event.validation";



const router = Router();

router.post('/', validationHandler(eventValidation.createEventValidationSchema), auth("organizer"), eventController.createEvent)
router.get("/", eventController.getAllEvent);
router.get("/:id", eventController.getSingleEvent);
router.patch("/:id", auth("organizer"), eventController.updateEvent);
router.delete("/:id", auth("organizer"), eventController.deleteEvent);

export const eventRoute = router;