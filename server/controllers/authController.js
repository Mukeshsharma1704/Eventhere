const User = require("../models/User");
const OTP = require("../models/OTP");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { sendOTPEmail } = require("../utils/email");

const generateToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

exports.registerUser = async (req, res) => {
    const { name, email, password } = req.body;

    try {
        const userExists = await User.findOne({ email });

        if (userExists && userExists.isVerified) {
            return res.status(400).json({
                error: "User already exists"
            });
        }

        // Generate OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        // Send email before creating the account
        await sendOTPEmail(email, otp, "account_verification");

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Remove previous OTPs
        await OTP.deleteMany({
            email,
            action: "account_verification"
        });

        // Store new OTP
        await OTP.create({
            email,
            otp,
            action: "account_verification"
        });

        // Create new user or update existing unverified user
        let newUser;

        if (userExists) {
            userExists.name = name;
            userExists.password = hashedPassword;
            newUser = await userExists.save();
        } else {
            newUser = await User.create({
                name,
                email,
                password: hashedPassword,
                role: "user",
                isVerified: false,
            });
        }

        res.status(201).json({
            message: "OTP sent successfully. Please verify your account.",
            email: newUser.email,
        });

    } catch (error) {
        console.error("Registration Error:", error);

        res.status(500).json({
            message: "Error registering user",
            error: error.message
        });
    }
};

exports.loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ error: "Invalid credentials, please sign up first" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ error: "Invalid credentials" });
        }

        if (!user.isVerified && user.role === "user") {
            const otp = Math.floor(100000 + Math.random() * 900000).toString();
            await OTP.deleteMany({ email, action: "account_verification" });
            console.log(`OTP for ${email}: ${otp}`);
            await OTP.create({ email, otp, action: "account_verification" });
            await sendOTPEmail(email, otp, "account_verification");

            return res.status(400).json({
                error: "Account not verified. Please check your email for OTP to verify your account.",
            });
        }

        res.json({
            message: "Login successful",
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user._id, user.role),
        });
    } catch (error) {
        console.error("Error logging in:", error);
        res.status(500).json({ error: "Server error during login" });
    }
};

exports.verifyOtp = async (req, res) => {
    const { email, otp } = req.body;

    try {
        const otpRecord = await OTP.findOne({ email, otp, action: "account_verification" });
        if (!otpRecord) {
            return res.status(400).json({ error: "Invalid OTP or OTP expired" });
        }

        const user = await User.findOneAndUpdate(
            { email },
            { isVerified: true },
            { new: true }
        );
        await OTP.deleteMany({ email, action: "account_verification" });

        res.json({
            message: "Account verified successfully",
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user._id, user.role),
        });
    } catch (error) {
        console.error("Error verifying OTP:", error);
        res.status(500).json({ error: "Server error during OTP verification" });
    }
};

exports.forgotPassword = async (req, res) => {
    const { email } = req.body;

    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ error: "No account found with this email" });
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        await OTP.deleteMany({ email, action: "password_reset" });
        await OTP.create({ email, otp, action: "password_reset" });
        await sendOTPEmail(email, otp, "password_reset");

        res.json({ message: "Password reset OTP sent to your email." });
    } catch (error) {
        console.error("Forgot Password Error:", error);
        res.status(500).json({ error: "Error sending password reset OTP" });
    }
};

exports.resetPassword = async (req, res) => {
    const { email, otp, newPassword } = req.body;

    try {
        if (!newPassword || newPassword.length < 6) {
            return res.status(400).json({ error: "Password must be at least 6 characters" });
        }

        const otpRecord = await OTP.findOne({ email, otp, action: "password_reset" });
        if (!otpRecord) {
            return res.status(400).json({ error: "Invalid or expired OTP" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);

        await User.findOneAndUpdate(
            { email },
            { password: hashedPassword, isVerified: true }
        );

        await OTP.deleteMany({ email, action: "password_reset" });

        res.json({ message: "Password reset successful! You can now log in." });
    } catch (error) {
        console.error("Reset Password Error:", error);
        res.status(500).json({ error: "Server error while resetting password" });
    }
};