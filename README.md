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

### EmailJS
1. Créez un compte sur [EmailJS.com](https://emailjs.com)
2. Configurez un service email
3. Créez un template
4. Ajoutez vos clés dans `.env`:

```env
VITE_EMAILJS_PUBLIC_KEY=your_public_key
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
```

### Cloudflare Turnstile
1. Allez sur [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Créez un site Turnstile
3. Ajoutez votre clé dans `.env`:

```env
VITE_TURNSTILE_SITE_KEY=your_turnstile_site_key
```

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
