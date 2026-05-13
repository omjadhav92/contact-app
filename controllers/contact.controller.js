import Contact from "../models/contacts.models.js"  //
import mongoose from "mongoose"

export const getContacts = async (req, res) => {
    try {

        const {page = 1 , limit = 3 } =  req.query

        const options = {
            page : parseInt(page),
            limit: parseInt(limit)

        }

        //const contacts = await Contact.find()
         const result = await Contact.paginate({} , options)
         // res.send(result)
         res.render('home', {
              totalDocs: result.totalDocs,
              limit: result.limit,
              totalPages: result.limit,
              currentPage: result.page,
              Counter: result.pagingcounter,
              hasPrevPage: result.hasPrevPage,
              hasNextPage: result.hasNextPage,
              prevPage: result.prevpage,
              nextPage: result.nextpage,
              contacts: result.docs

          })
       


    } catch (err) {
        console.error(err)
        res.status(500).send('there are page is not found')
    }
}

export const getContactById = async (req, res) => {
    var paramid = mongoose.Types.ObjectId.isValid(req.params.id)
    try {
        const contact = await Contact.findById(req.params.id)
        if (!contact) return res.status(404).send('Contact not found')
        res.render('show-contact', { contact })
    } catch (err) {
        console.error(err)
        res.status(500).send('Server Error')
    }
}

export const getAddContactPage = (req, res) => {   // ✅ added missing function
    res.render('add-contact')
}

export const createContact = async (req, res) => {
    try {
        await Contact.create(req.body)
        res.redirect('/')
    } catch (err) {
        console.error(err)
        res.status(500).send('Server Error')
    }
}

export const getUpdateContactPage = async (req, res) => {  // ✅ added missing function
    try {
        const contact = await Contact.findById(req.params.id)
        if (!contact) return res.status(404).send('Contact not found')
        res.render('update-contact', { contact })
    } catch (err) {
        console.error(err)
        res.status(500).send('Server Error')
    }
}

export const updateContact = async (req, res) => {
    try {
        await Contact.findByIdAndUpdate(req.params.id, req.body)
        res.redirect('/')
    } catch (err) {
        console.error(err)
        res.status(500).send('Server Error')
    }
}

export const deleteContact = async (req, res) => {
    try {
        await Contact.findByIdAndDelete(req.params.id)
        res.redirect('/')
    } catch (err) {
        console.error(err)
        res.status(500).send('Server Error')
    }
}