import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import nodemailer from 'nodemailer'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

const transporter = nodemailer.createTransport({
  host: process.env.VITE_SMTP_HOST,
  port: process.env.VITE_SMTP_PORT,
  auth: {
    user: process.env.VITE_SMTP_USER,
    pass: process.env.VITE_SMTP_PASS
  }
})

app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Tous les champs sont requis'
      })
    }

    const mailOptions = {
      from: process.env.VITE_FROM_EMAIL,
      to: process.env.VITE_TO_EMAIL,
      subject: `Nouveau message de contact - ${process.env.VITE_APP_NAME}`,
      html: `
        <div style="font-family: 'Roboto Mono', monospace; background-color: #0a0a0a; color: #ffffff; padding: 20px;">
          <h1 style="color: #ffffff; text-transform: uppercase; letter-spacing: 0.1em;">Nouveau Message de Contact</h1>

          <div style="border: 1px solid rgba(255,255,255,0.1); padding: 20px; margin: 20px 0;">
            <h3 style="color: #ffffff; text-transform: uppercase; font-size: 14px; letter-spacing: 0.05em;">Informations du contact :</h3>
            <p><strong>Nom :</strong> ${name}</p>
            <p><strong>Email :</strong> ${email}</p>
          </div>

          <div style="border: 1px solid rgba(255,255,255,0.1); padding: 20px; margin: 20px 0;">
            <h3 style="color: #ffffff; text-transform: uppercase; font-size: 14px; letter-spacing: 0.05em;">Message :</h3>
            <p style="line-height: 1.6;">${message.replace(/\n/g, '<br>')}</p>
          </div>

          <p style="font-size: 12px; color: rgba(255,255,255,0.6); margin-top: 30px;">
            Ce message a été envoyé depuis le site web ${process.env.VITE_APP_NAME}.
          </p>
        </div>
      `,
      text: `
Nouveau message de contact - ${process.env.VITE_APP_NAME}

Nom: ${name}
Email: ${email}

Message:
${message}

---
Ce message a été envoyé depuis le site web ${process.env.VITE_APP_NAME}.
      `
    }

    await transporter.sendMail(mailOptions)

    res.json({
      success: true,
      message: 'Message envoyé avec succès !'
    })

  } catch (error) {
    console.error('Erreur lors de l\'envoi de l\'email:', error)
    res.status(500).json({
      success: false,
      message: 'Erreur lors de l\'envoi du message. Veuillez réessayer.'
    })
  }
})

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' })
})

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
  console.log(`📧 SMTP configured for ${process.env.VITE_SMTP_HOST}`)
})