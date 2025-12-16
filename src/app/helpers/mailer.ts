import { User } from "@/models/userModel";
import nodemailer from "nodemailer";
import bcryptjs from "bcryptjs";
import { v4 as uuidv4 } from "uuid";

interface SendEmailParams {
    email: string;
    emailtype: "VERIFY" | "RESET";
    userId: string;
}

const sendEmail = async ({ email, emailtype, userId }: SendEmailParams) => {
    try {
        // Generate secure token using uuid v4
        const rawToken = uuidv4();

        // Hash token before storing
        const hashedToken = await bcryptjs.hash(rawToken, 10);

        // Save hashed token to DB
        if (emailtype === "VERIFY") {
            await User.findByIdAndUpdate(userId, {
                $set: {
                    verifyToken: hashedToken,
                    verifyTokenExpiry: Date.now() + 3600000,
                }
            });
        } else {
            await User.findByIdAndUpdate(userId, {
                $set: {
                    forgotPasswordToken: hashedToken,
                    forgotPasswordTokenExpiry: Date.now() + 3600000,
                }
            });
        }

        // Setup Transporter
        const transporter = nodemailer.createTransport({
            host: process.env.MAILTRAP_HOST,
            port: Number(process.env.MAILTRAP_PORT),
            auth: {
                user: process.env.MAILTRAP_USER,
                pass: process.env.MAILTRAP_PASS,
            },
        });

        // Final Link
        const link =
            emailtype === "VERIFY"
                ? `${process.env.DOMAIN}/verifyemail?token=${hashedToken}`
                : `${process.env.DOMAIN}/resetpassword?token=${hashedToken}`;

        // HTML Template
        const html = `
            <div style="font-family: Arial; padding: 20px;">
                <h2>${emailtype === "VERIFY" ? "Verify Your Email" : "Reset Your Password"}</h2>

                <p>
                    Click 
                    <a href="${link}">Here</a> 
                    to ${emailtype === "VERIFY" ? "verify your email" : "reset your password"}.
                </p>

                <a href="${link}" 
                   style="
                      background: ${emailtype === "VERIFY" ? "#4CAF50" : "#f44336"};
                      padding: 10px 20px; 
                      color: white; 
                      text-decoration: none;
                      border-radius: 5px;
                   ">
                   ${emailtype === "VERIFY" ? "Verify Email" : "Reset Password"}
                </a>

                <p style="margin-top: 20px;">Or copy and paste below link:</p>
                <p>${link}</p>
            </div>
        `;

        // Send email
        return await transporter.sendMail({
            from: "hello@nishantrajput.site",
            to: email,
            subject:
                emailtype === "VERIFY"
                    ? "Verify Your Email Address"
                    : "Reset Your Password",
            html,
        });
    } catch (err) {
        throw new Error(err instanceof Error ? err.message : "Email sending error");
    }
};

export default sendEmail;
