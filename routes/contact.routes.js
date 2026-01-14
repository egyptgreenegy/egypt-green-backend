import { Router } from "express";
import { createContact, getAllContacts } from "../controllers/contact.controller.js";

const contactRouter = Router();

contactRouter.post("/", createContact);
contactRouter.get("/", getAllContacts);

export default contactRouter;
