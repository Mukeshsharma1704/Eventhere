
const express = require("express");
const router = express.Router();

const { protect, admin } = require("../middleware/auth.js");

const { bookEvent, sendBookingOTP, getMyBookings, confirmBooking, cancelBooking } = require("../controllers/bookingController.js");

// Book event
router.post("/", protect, bookEvent);

// Send booking OTP
router.post("/send-otp", protect, sendBookingOTP);

// Get my bookings
router.get("/my", protect, getMyBookings);

// Admin confirms booking
router.put("/:id/confirm", protect, admin, confirmBooking);

// Cancel booking
router.delete("/:id", protect, cancelBooking);

module.exports = router;
