import nodemailer from "nodemailer";

class ContactController {
  // send an email
  static async sendEmail(req, res) {
    try {
      const { name, email, message } = req.body;

      if (!name || !email || !message) {
        return res.status(400).json({ error: "Missing fields" });
      }

      const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 587,
        secure: false,
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });
      // eslint-disable-next-line no-unused-vars
      const info = await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_USER,
        replyTo: email,
        subject: `Signeroo: Message Received from ${name}`,
        html: `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
      <h2 style="color: #23356f;">New Contact Form Message</h2>

      <p>
        This message was submitted through the contact form on <strong>Signeroo</strong>.
      </p>

      <hr />

      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>

      <hr />

      <p><strong>Message:</strong></p>
      <p style="background: #f9f9f9; padding: 12px; border-radius: 8px;">
        ${message}
      </p>

      <hr />

      <p style="font-size: 12px; color: #777;">
        You can reply directly to this email to respond to the sender.
      </p>
    </div>
  `,
      });

      res.status(200).json({ message: "Email sent successfully" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Failed to send email" });
    }
  }
}

export default ContactController;
