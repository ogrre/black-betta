const { Resend } = require('resend')
const nodemailer = require('nodemailer')

const isDevelopment = process.env.NODE_ENV === 'development'
const isPreview = process.env.VERCEL_ENV === 'preview'
const isProduction = process.env.VERCEL_ENV === 'production'

// Configuration Resend pour production
const resend = new Resend(process.env.RESEND_API_KEY)

// Configuration Mailtrap pour développement
const mailtrapTransporter = nodemailer.createTransporter({
  host: process.env.MAILTRAP_HOST || 'smtp.mailtrap.io',
  port: process.env.MAILTRAP_PORT || 2525,
  auth: {
    user: process.env.MAILTRAP_USER,
    pass: process.env.MAILTRAP_PASSWORD
  }
})

// Fonction pour vérifier Turnstile
async function verifyTurnstile(token) {
  if (isDevelopment) {
    // Skip Turnstile verification in development
    return { success: true }
  }

  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      secret: process.env.TURNSTILE_SECRET_KEY,
      response: token,
    }),
  })

  return await response.json()
}

// Fonction d'envoi d'email
async function sendEmail(formData) {
  const emailData = {
    from: process.env.FROM_EMAIL || 'noreply@blackbetta.dev',
    to: process.env.TO_EMAIL || 'contact@blackbetta.dev',
    subject: `Nouveau message de ${formData.name} - Black Betta`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #0a0a0a; border-bottom: 1px solid #eee; padding-bottom: 10px;">
          Nouveau message depuis Black Betta
        </h2>

        <div style="margin: 20px 0;">
          <p><strong>Nom:</strong> ${formData.name}</p>
          <p><strong>Email:</strong> ${formData.email}</p>
        </div>

        <div style="margin: 20px 0;">
          <h3 style="color: #333;">Message:</h3>
          <div style="background: #f9f9f9; padding: 15px; border-left: 4px solid #0a0a0a;">
            ${formData.message.replace(/\n/g, '<br>')}
          </div>
        </div>

        <hr style="margin: 30px 0; border: none; border-top: 1px solid #eee;">
        <p style="color: #666; font-size: 12px;">
          Message envoyé depuis le site Black Betta • ${new Date().toLocaleString('fr-FR')}
        </p>
      </div>
    `,
    text: `
Nouveau message depuis Black Betta

Nom: ${formData.name}
Email: ${formData.email}

Message:
${formData.message}

---
Message envoyé le ${new Date().toLocaleString('fr-FR')}
    `
  }

  if (isDevelopment) {
    // Utiliser Mailtrap en développement
    await mailtrapTransporter.sendMail(emailData)
    return { success: true, provider: 'mailtrap' }
  } else {
    // Utiliser Resend en production/preview
    await resend.emails.send(emailData)
    return { success: true, provider: 'resend' }
  }
}

module.exports = async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true)
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT')
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version')

  if (req.method === 'OPTIONS') {
    res.status(200).end()
    return
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { name, email, message, turnstileToken } = req.body

    // Validation des champs
    if (!name || !email || !message) {
      return res.status(400).json({
        error: 'Tous les champs sont requis',
        success: false
      })
    }

    // Validation email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        error: 'Email invalide',
        success: false
      })
    }

    // Vérification Turnstile (sauf en développement)
    if (!isDevelopment) {
      if (!turnstileToken) {
        return res.status(400).json({
          error: 'Vérification CAPTCHA requise',
          success: false
        })
      }

      const turnstileResult = await verifyTurnstile(turnstileToken)
      if (!turnstileResult.success) {
        return res.status(400).json({
          error: 'Échec de la vérification CAPTCHA',
          success: false
        })
      }
    }

    // Envoi de l'email
    const result = await sendEmail({ name, email, message })

    return res.status(200).json({
      success: true,
      message: 'Message envoyé avec succès',
      provider: result.provider,
      environment: isDevelopment ? 'development' : (isPreview ? 'preview' : 'production')
    })

  } catch (error) {
    console.error('Erreur lors de l\'envoi de l\'email:', error)
    return res.status(500).json({
      error: 'Erreur interne du serveur',
      success: false,
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    })
  }
}