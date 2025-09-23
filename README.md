# Black Betta

Site web de développement web industriel et brut. Architecture moderne avec Vue.js et design brutaliste.

## 🚀 Fonctionnalités

- **Design brutaliste** avec theme Black Betta
- **Architecture serverless** (100% frontend)
- **Système multilingue** (FR/EN) avec détection automatique
- **Formulaire de contact** avec EmailJS
- **Protection anti-spam** avec Cloudflare Turnstile
- **Analytics** Cloudflare intégrées
- **Cookie consent** RGPD compliant

## 🛠 Technologies

- **Frontend**: Vue 3 + Vite + Vue Router + Vue I18n
- **Styling**: Tailwind CSS (CDN)
- **Emails**: EmailJS (serverless)
- **Anti-spam**: Cloudflare Turnstile
- **Analytics**: Cloudflare Analytics
- **Déploiement**: Vercel

## 📦 Installation

```bash
npm install
npm run dev
```

## 🔧 Configuration

### Services Email

#### Production (Resend)
1. Créez un compte sur [Resend.com](https://resend.com)
2. Générez une clé API
3. Configurez votre domaine (optionnel)

#### Développement (Mailtrap)
1. Créez un compte sur [Mailtrap.io](https://mailtrap.io)
2. Créez une boîte email de test
3. Récupérez les credentials SMTP

#### Variables d'environnement
Ajoutez ces variables dans votre `.env`:

```env
# Resend (Production/Preview)
RESEND_API_KEY=re_xxxxxxxxx

# Mailtrap (Développement)
MAILTRAP_HOST=smtp.mailtrap.io
MAILTRAP_PORT=2525
MAILTRAP_USER=your_mailtrap_user
MAILTRAP_PASSWORD=your_mailtrap_password

# Configuration email
FROM_EMAIL=noreply@betta.black
TO_EMAIL=contact@betta.black
```

### Cloudflare Turnstile
1. Allez sur [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Créez un site Turnstile
3. Ajoutez vos clés dans `.env`:

```env
VITE_TURNSTILE_SITE_KEY=your_turnstile_site_key
TURNSTILE_SECRET_KEY=your_turnstile_secret_key
```

**Note**: Turnstile est automatiquement désactivé en développement.

## 🚀 Déploiement

Le projet est optimisé pour Vercel avec `vercel.json` inclus.

1. Push sur GitHub/GitLab
2. Connectez à Vercel
3. Configurez les variables d'environnement
4. Déployez !

## 📁 Structure

```
src/
├── components/          # Composants Vue
├── views/              # Pages
├── router/             # Vue Router
├── services/           # Services (EmailJS)
├── locales/            # Traductions i18n
├── data/               # Données JSON
└── assets/             # Ressources
```

## 🎯 Performance

- ✅ Architecture serverless
- ✅ Assets optimisés
- ✅ Cache Vercel configuré
- ✅ Chunking automatique
- ✅ Lazy loading

---

**Développé avec** ❤️ **par Black Betta**
