const Event = require("../models/Event.js");

exports.getAllEvents = async (req, res) => {
    try {
        const filters = {};

        if (req.query.category) {
            filters.category = req.query.category;
        }
        if (req.query.ticketPrice) {
            filters.ticketPrice = req.query.ticketPrice;
        }
        if (req.query.search) {
            filters.title = { $regex: req.query.search, $options: "i" };
        }

        const events = await Event.find(filters).sort({ date: 1 });
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: error.message, error: error.message });
    }
};

exports.getEventById = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) {
            return res.status(404).json({ message: "Event not found", error: "Event not found" });
        }
        res.json(event);
    } catch (error) {
        res.status(500).json({ message: error.message, error: error.message });
    }
};

exports.createEvent = async (req, res) => {
    const {
        title,
        description,
        date,
        location,
        category,
        totalSeats,
        ticketPrice,
        availableSeats,
        imageUrl,
        image
    } = req.body;

    try {
        const seats = Number(totalSeats);
        const price = Number(ticketPrice);

        const event = await Event.create({
            title,
            description,
            date,
            location,
            category,
            totalSeats: seats,
            ticketPrice: price,
            availableSeats: availableSeats !== undefined ? Number(availableSeats) : seats,
            imageUrl: imageUrl || image || "",
            createdBy: req.user?._id,
        });
        res.status(201).json(event);
    } catch (error) {
        console.error("Create Event Error:", error);
        res.status(400).json({ message: error.message, error: error.message });
    }
};

exports.updateEvent = async (req, res) => {
    const {
        title,
        description,
        date,
        location,
        category,
        totalSeats,
        ticketPrice,
        availableSeats,
        imageUrl,
        image
    } = req.body;

    try {
        const event = await Event.findByIdAndUpdate(
            req.params.id,
            {
                title,
                description,
                date,
                location,
                category,
                totalSeats,
                availableSeats,
                ticketPrice,
                imageUrl: imageUrl || image,
            },
            { new: true }
        );
        if (!event) {
            return res.status(404).json({ message: "Event not found", error: "Event not found" });
        }
        res.json(event);
    } catch (error) {
        res.status(500).json({ message: error.message, error: error.message });
    }
};

exports.deleteEvent = async (req, res) => {
    try {
        const event = await Event.findByIdAndDelete(req.params.id);
        if (!event) {
            return res.status(404).json({ message: "Event not found", error: "Event not found" });
        }
        res.json({ message: "Event deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message, error: error.message });
    }
};