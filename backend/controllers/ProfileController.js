import supabase from "../supabase.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";

const FRONTEND_URL = "http://localhost:5173";

class ProfileController {
    static async getProfileData(req, res) {
        try {
            const userId = req.user.id;
            const { data, error } = await supabase
                .schema('coredevs')
                .from('users')
                .select('username, firstname, lastname, region, email, profile_pic')
                .eq('id', userId)
                .single();

            if (error) throw error;
            res.json(data);
        } catch (err) {
            console.error("Fetch Profile info error:", err);
            res.status(500).json({ error: "Failed to fetch profile" })
        }
    }
    static async updateProfileInfo(req, res) {
        try {
            const userId = req.user.id; // from JWT middleware
            let updateDataObj = {...req.body}
            if (updateDataObj.password) {
                const hashedPassword = await bcrypt.hash(updateDataObj.password, 10);
                updateDataObj.password = hashedPassword;
            }
            const { data, error } = await supabase
                .schema('coredevs')
                .from('users')
                .update(updateDataObj)
                .eq('id', userId)
                .select('*');

            if (error) throw error;
            res.status(201).json(data);
        } catch (err) {
            console.error("Error while saving updated profile info:", err);
            res.status(500).json({ error: "Failed to save updated profile info" });
        }
    }

    static async requestPasswordReset(req, res) {
        try {
            const userId = req.user.id;

            const { data: user } = await supabase
                .schema('coredevs')
                .from('users')
                .select('email, username')
                .eq('id', userId)
                .single();

            const resetToken = jwt.sign(
                { id: userId, purpose: "password_reset" },
                process.env.JWT_SECRET + "_reset",
                { expiresIn: "15m" }
            );

            const resetLink = `${FRONTEND_URL}/reset-password?token=${resetToken}`;

            const transporter = nodemailer.createTransport({
                service: "gmail",
                auth: {
                    user: process.env.EMAIL_USER,
                    pass: process.env.EMAIL_PASS,
                },
            });

            await transporter.sendMail({
                from: process.env.EMAIL_USER,
                to: user.email,
                subject: "Password Reset Request for Signeroo",
                html: `<p>Hi ${user.username},</p>
                    </p>
                    <p>Your Signeroo password can be reset by clicking the button below within 15 minutes of recieving this email.</p>
                    <p>If you did not request a password reset, please ignore this email.</p>
                    <a href="${resetLink}"
                        style="display: inline-block; padding: 10px 20px; font-size: 16px; color: white; background-color: #2778aa; text-decoration: none; border-radius: 5px;">
                    > Reset Password </a>`,
            });

            res.json({ message: "Password reset email sent" });
        } catch (err) {
            console.error(err);
            res.status(500).json({ error: "Failed to send reset email" });
        }
    }

    static async confirmPasswordReset(req, res) {
        try {
            const { token, newPassword } = req.body;

            let decoded;
            try {
                decoded = jwt.verify(token, process.env.JWT_SECRET + "_reset");
            } catch {
                return res.status(401).json({ error: "Invalid or expired reset token" });
            }

            if (decoded.purpose !== "password_reset") {
                return res.status(401).json({ error: "Invalid token" });
            }

            const hashedPassword = await bcrypt.hash(newPassword, 10);

            await supabase
                .schema('coredevs')
                .from('users')
                .update({ password: hashedPassword })
                .eq('id', decoded.id);

            res.json({ message: "Password updated successfully" });
        } catch (err) {
            console.error(err);
            res.status(500).json({ error: "Failed to update password" });
        }
    }

}
export default ProfileController;