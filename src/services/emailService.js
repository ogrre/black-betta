import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

class EmailService {
  constructor() {
    this.api = axios.create({
      baseURL: `${API_BASE_URL}/api`,
      headers: {
        'Content-Type': 'application/json',
      },
    })
  }

  async sendContactMessage(contactData) {
    try {
      const response = await this.api.post('/contact', contactData)
      return response.data
    } catch (error) {
      if (error.response) {
        throw new Error(error.response.data.message || 'Erreur lors de l\'envoi du message')
      } else if (error.request) {
        throw new Error('Impossible de contacter le serveur. Vérifiez votre connexion.')
      } else {
        throw new Error('Une erreur inattendue s\'est produite')
      }
    }
  }

  async checkServerHealth() {
    try {
      const response = await this.api.get('/health')
      return response.data
    } catch (error) {
      throw new Error('Le serveur n\'est pas disponible')
    }
  }
}

export default new EmailService()