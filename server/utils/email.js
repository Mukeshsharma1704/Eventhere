const nodeMailer = require("nodemailer");
const dotenv = require("dotenv");

dotenv.config();

const transporter = nodeMailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Send OTP Email
exports.sendOTPEmail = async (userEmail, otp, type) => {
    try {
        const title =
            type === "account_verification"
                ? "Eventhere Account Verification"
                : type === "password_reset"
                ? "Eventhere Password Reset"
                : "Eventhere Event Booking";

        const msg =
            type === "account_verification"
                ? `Your OTP for account verification is ${otp}. It will expire in 5 minutes.`
                : type === "password_reset"
                ? `Your OTP to reset your password is ${otp}. It will expire in 5 minutes.`
                : `Your OTP for event booking is ${otp}. It will expire in 5 minutes.`;

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: userEmail,
            subject: title,
            html: `
                <div style="font-family: Arial, sans-serif; text-align: center; padding: 20px;">
                    <h2 style="color: #111;">${title}</h2>
                    <p style="color: #555; font-size: 16px;">${msg}</p>
                    <div style="margin: 20px auto; padding: 15px; font-size: 24px; font-weight: bold;">
                        ${otp}
                    </div>
                    <p style="color: #999; font-size: 12px;">
                        This code expires in 5 minutes.
                    </p>
                </div>
            `
        };

        await transporter.sendMail(mailOptions);

        console.log(`OTP email sent to ${userEmail} for ${type}`);

        return true;

    } catch (error) {
        console.error(`Error sending OTP email to ${userEmail}:`, error);
        throw error;
    }
};

// Send Booking Confirmation Email
exports.sendBookingEmail = async (userEmail, userName, eventTitle) => {
    try {
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: userEmail,
            subject: `Booking confirmed for ${eventTitle}`,
            html: `
                <div style="font-family: Arial, sans-serif; text-align: center; padding: 20px;">
                    <h2 style="color: #111;">Booking Confirmed</h2>
                    <p style="color: #555; font-size: 16px;">
                        Hi ${userName}, your booking for
                        <strong>${eventTitle}</strong> has been confirmed.
                    </p>
                    <p style="color: #999; font-size: 12px;">
                        Thank you for booking with us.
                    </p>
                </div>
            `
        };

        await transporter.sendMail(mailOptions);

        console.log(`Booking confirmation email sent to ${userEmail}`);

        return true;

    } catch (error) {
        console.error("Error sending booking email:", error);
        throw error;
    }
};

// Send Contact Us Inquiry Email
exports.sendContactEmail = async (senderName, senderEmail, subject, message) => {
    try {
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER,
            replyTo: senderEmail,
            subject: `[Eventhere Contact] ${subject}`,
            html: `
                <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 600px; margin: auto; border: 1px solid #e5e7eb; border-radius: 10px;">
                    <h2 style="color: #111; margin-bottom: 12px;">New Contact Message — Eventhere</h2>
                    <p style="color: #374151; font-size: 14px;"><strong>Name:</strong> ${senderName}</p>
                    <p style="color: #374151; font-size: 14px;"><strong>Email:</strong> ${senderEmail}</p>
                    <p style="color: #374151; font-size: 14px;"><strong>Subject:</strong> ${subject}</p>
                    <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
                    <p style="color: #111827; font-size: 15px; white-space: pre-line;">${message}</p>
                </div>
            `
        };

        await transporter.sendMail(mailOptions);

        console.log(`Contact email received from ${senderEmail}`);

        return true;

    } catch (error) {
        console.error("Error sending contact email:", error);
        throw error;
    }
};