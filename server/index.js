const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const mongoose = require("mongoose");
const authRoutes = require("./routes/auth.js");
const eventRoutes = require("./routes/event.js");
const bookingRoutes = require("./routes/booking.js");
const contactRoutes = require("./routes/contact.js");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());


// Routes
app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/booking", bookingRoutes);
app.use("/api/contact", contactRoutes);

// connect to mongoose

mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log("connected to database");
}).catch((error) => {
    console.log("error connecting to database", error);
})



const port = process.env.PORT || 5001;

app.listen(port, ()=> {
    console.log(`Server is running on port ${port}`)
})