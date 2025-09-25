import emailjs from '@emailjs/browser'

class EmailJSService {
  constructor() {
    this.publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    this.serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    this.templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    this.initialized = false
  }

  init() {
    if (this.publicKey && !this.initialized) {
      emailjs.init(this.publicKey)
      this.initialized = true
    }
  }

  async sendContactMessage(formData) {
    try {
      this.init()

      if (!this.publicKey || !this.serviceId || !this.templateId) {
        throw new Error('Configuration EmailJS manquante')
      }

      // Basic validation
      if (!formData.name || !formData.email || !formData.message) {
        throw new Error('Tous les champs sont requis')
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!formData.email || !emailRegex.test(formData.email)) {
        throw new Error('Adresse email invalide')
      }

      // Verify Turnstile token (skip in development)
      const isDevelopment = import.meta.env.DEV
      if (!isDevelopment && !formData.turnstileToken) {
        throw new Error('Vérification CAPTCHA requise')
      }

      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
        to_email: 'contact@betta.black',
        reply_to: formData.email,
        sent_at: new Date().toLocaleString('fr-FR')
      }

      const response = await emailjs.send(
        this.serviceId,
        this.templateId,
        templateParams
      )

      if (response.status === 200) {
        return {
          success: true,
          message: 'Message envoyé avec succès !'
        }
      } else {
        throw new Error('Échec de l\'envoi du message')
      }

    } catch (error) {
      console.error('Erreur EmailJS:', error)
      return {
        success: false,
        message: error.message || 'Erreur lors de l\'envoi du message'
      }
    }
  }
}

export default new EmailJSService()