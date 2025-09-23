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
        throw new Error('EmailJS configuration missing')
      }

      // Verify Turnstile token client-side (basic check)
      if (!formData.turnstileToken) {
        throw new Error('Verification required')
      }

      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
        to_name: 'Black Betta',
        reply_to: formData.email
      }

      const response = await emailjs.send(
        this.serviceId,
        this.templateId,
        templateParams
      )

      if (response.status === 200) {
        return {
          success: true,
          message: 'Message sent successfully!'
        }
      } else {
        throw new Error('Failed to send message')
      }

    } catch (error) {
      console.error('EmailJS Error:', error)
      return {
        success: false,
        message: error.message || 'Failed to send message. Please try again.'
      }
    }
  }
}

export default new EmailJSService()