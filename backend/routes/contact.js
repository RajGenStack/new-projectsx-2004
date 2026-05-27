const express = require('express')
const router = express.Router()
const nodemailer = require('nodemailer')
const mongoose = require('mongoose')

// MongoDB schema
const contactSchema = new mongoose.Schema({
  name: String,
  email: String,
  subject: String,
  message: String,
  ip: String,
  createdAt: { type: Date, default: Date.now }
})
const Contact = mongoose.models.Contact || mongoose.model('Contact', contactSchema)

// Nodemailer transporter
const getTransporter = () => nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD
  }
})

router.post('/', async (req, res) => {
  const { name, email, subject, message } = req.body

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'All fields are required' })
  }

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email address' })
  }

  try {
    // Save to MongoDB
    if (mongoose.connection.readyState === 1) {
      await Contact.create({
        name, email, subject, message,
        ip: req.ip
      })
    }

    // Send email to Rajan
    const transporter = getTransporter()
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
      to: process.env.GMAIL_USER,
      subject: `📩 Portfolio Contact: ${subject}`,
      html: `
        <div style="font-family: 'DM Sans', sans-serif; max-width: 600px; margin: 0 auto; background: #0A0F1E; color: #F0EDE6; padding: 32px; border-radius: 16px; border: 1px solid rgba(212,175,55,0.3);">
          <h2 style="color: #D4AF37; margin-top: 0; font-size: 24px;">New Contact Form Message</h2>
          <div style="background: rgba(255,255,255,0.05); padding: 20px; border-radius: 12px; margin-bottom: 16px;">
            <p style="margin: 0 0 8px; color: #888; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">FROM</p>
            <p style="margin: 0; font-size: 18px; font-weight: 600;">${name}</p>
            <p style="margin: 4px 0 0; color: #D4AF37;">${email}</p>
          </div>
          <div style="background: rgba(255,255,255,0.05); padding: 20px; border-radius: 12px; margin-bottom: 16px;">
            <p style="margin: 0 0 8px; color: #888; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">SUBJECT</p>
            <p style="margin: 0; font-size: 16px;">${subject}</p>
          </div>
          <div style="background: rgba(255,255,255,0.05); padding: 20px; border-radius: 12px;">
            <p style="margin: 0 0 8px; color: #888; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">MESSAGE</p>
            <p style="margin: 0; line-height: 1.6; white-space: pre-wrap;">${message}</p>
          </div>
          <p style="color: #444; font-size: 12px; margin-top: 24px; text-align: center;">Sent from your portfolio website</p>
        </div>
      `
    })

    // Auto-reply to sender
    await transporter.sendMail({
      from: `"Rajan Kumar" <${process.env.GMAIL_USER}>`,
      to: email,
      subject: `Thanks for reaching out, ${name}! 👋`,
      html: `
        <div style="font-family: 'DM Sans', sans-serif; max-width: 600px; margin: 0 auto; background: #0A0F1E; color: #F0EDE6; padding: 32px; border-radius: 16px; border: 1px solid rgba(212,175,55,0.3);">
          <h2 style="color: #D4AF37; margin-top: 0;">Hey ${name}, thanks for your message! 🚀</h2>
          <p style="color: #ccc; line-height: 1.7;">I've received your message and will get back to you as soon as possible — usually within 24–48 hours.</p>
          <div style="background: rgba(212,175,55,0.1); border: 1px solid rgba(212,175,55,0.3); padding: 16px; border-radius: 12px; margin: 20px 0;">
            <p style="margin: 0; color: #D4AF37; font-style: italic;">"${message.substring(0, 120)}${message.length > 120 ? '...' : ''}"</p>
          </div>
          <p style="color: #ccc; line-height: 1.7;">In the meantime, feel free to check out my work on <a href="https://github.com/RajGenStack" style="color: #D4AF37;">GitHub</a> or connect on <a href="https://www.linkedin.com/in/rajan-kumar42" style="color: #D4AF37;">LinkedIn</a>.</p>
          <p style="color: #ccc;">Best regards,<br/><strong style="color: #D4AF37;">Rajan Kumar</strong><br/><span style="color: #888; font-size: 13px;">AWS Cloud & DevOps Engineer</span></p>
        </div>
      `
    })

    res.json({ success: true, message: 'Message sent successfully!' })

  } catch (err) {
    console.error('Contact error:', err)
    res.status(500).json({ error: 'Failed to send message. Please try again.' })
  }
})

module.exports = router
