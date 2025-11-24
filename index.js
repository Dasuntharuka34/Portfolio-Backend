const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: Number(process.env.EMAIL_PORT),
      secure: process.env.EMAIL_PORT === '465',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const info = await transporter.sendMail({
      from: `"${name}" <${process.env.EMAIL_FROM}>`,
      to: process.env.EMAIL_TO,
      subject: 'New Contact Form Submission',
      text: message,
      html: `<b>From:</b> ${name} <br/> <b>Email:</b> ${email} <br/> <b>Message:</b> ${message}`,
    });

    console.log('Message sent: %s', info.messageId);
    res.json({ message: 'Message sent successfully!' });
  } catch (error) {
    console.error('Error processing request:', error);
    // In production, you should not send the error message to the client
    res.status(500).json({ message: 'Error sending message.', error: error.message });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
