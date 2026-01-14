import asyncWrapper from "../middlewares/asyncWrapper.js";
import { Contact } from "../models/contacts.model.js";

export const createContact = asyncWrapper(async (req, res) => {
    const { name, email, message, phone, subject } = req.body;
    const newContact = await Contact.create({ name, email, message, phone, subject });
    res.status(201).json({ success: true, data: newContact });
});

export const getAllContacts = asyncWrapper(async (req, res) => {
    const contacts = await Contact.find();
    res.status(200).json({ success: true, data: contacts });
});