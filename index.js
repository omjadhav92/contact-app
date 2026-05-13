import express from "express"
import ContactRoutes from "./routes/contact.route.js"
import { connectDB } from "./config/database.js"
//import Contact from "./models/contacts.models.js"
const app = express()

const PORT = process.env.PORT




connectDB()

app.set('view engine', 'ejs')
app.use(express.urlencoded({ extended: false }))
app.use(express.static('public'))

app.use("/", ContactRoutes)

app.listen(PORT, () => {
    console.log(`successfully run the server 3000 ${PORT}.`)
})