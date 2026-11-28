import { Router } from "express";
import auth from "../../middleware/auth";
import { eventController } from "./event.controller";
import { validationHandler } from "../../middleware/validationHandler";
import { eventValidation } from "./event.validation";



const router = Router();

router.post('/', validationHandler(eventValidation.createEventValidationSchema), auth("organizer"), eventController.createEvent)
router.get("/", eventController.getAllEvent);

export const eventRoute = router;