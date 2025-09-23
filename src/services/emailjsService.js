// Email service using Resend API (production) or Mailtrap (development)

const isDevelopment = import.meta.env.DEV

class EmailService {
  constructor() {
    this.apiUrl = isDevelopment
      ? 'http://localhost:5173/api/contact'
      : '/api/contact'
  }

  async sendContactMessage(formData) {
    try {
      // Basic validation
      if (!formData.name || !formData.email || !formData.message) {
        throw new Error('Tous les champs sont requis')
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(formData.email)) {
        throw new Error('Adresse email invalide')
      }

      // Verify Turnstile token (skip in development)
      if (!isDevelopment && !formData.turnstileToken) {
        throw new Error('Vérification CAPTCHA requise')
      }

      // Prepare request data
      const requestData = {
        name: formData.name,
        email: formData.email,
        message: formData.message,
      }

      // Add turnstile token only if not in development
      if (!isDevelopment && formData.turnstileToken) {
        requestData.turnstileToken = formData.turnstileToken
      }

      // Send email via our API
      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData)
      })

      const data = await response.json()

      if (response.ok && data.success) {
        return {
          success: true,
          message: data.message || 'Message envoyé avec succès',
          provider: data.provider,
          environment: data.environment
        }
      } else {
        throw new Error(data.error || 'Échec de l\'envoi du message')
      }
    } catch (error) {
      console.error('Erreur Email Service:', error)
      return {
        success: false,
        message: error.message || 'Erreur lors de l\'envoi du message'
      }
    }
  }
}

export default new EmailService()