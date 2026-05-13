import express from "express"
import {
    getContacts,
    getContactById,
    getAddContactPage,
    createContact,
    getUpdateContactPage,
    updateContact,
    deleteContact
} from "../controllers/contact.controller.js"

const router = express.Router()

// Get all contacts
router.get('/', getContacts)

// Show single contact
router.get('/show-contact/:id', getContactById)

// Add contact - GET (form page) + POST (submit)
router.get('/add-contact', getAddContactPage)
router.post('/add-contact', createContact)

// Update contact - GET (form page) + POST (submit)
router.get('/update-contact/:id', getUpdateContactPage)
router.post('/update-contact', updateContact)

// Delete contact
router.get('/delete-contact/:id', deleteContact)

export default router