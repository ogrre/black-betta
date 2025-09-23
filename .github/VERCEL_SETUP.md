# 🔧 Configuration GitHub Actions + Vercel

## Secrets GitHub à configurer

Pour que la GitHub Action fonctionne, vous devez ajouter ces secrets dans votre repository GitHub :

### 📍 GitHub Repository Settings > Secrets and variables > Actions

| Secret Name | Description | Comment obtenir |
|-------------|-------------|-----------------|
| `VERCEL_TOKEN` | Token d'accès Vercel | [Dashboard Vercel](https://vercel.com/account/tokens) |
| `VERCEL_ORG_ID` | ID de votre organisation | Fichier `.vercel/project.json` |
| `VERCEL_PROJECT_ID` | ID du projet | Fichier `.vercel/project.json` |
| `RESEND_API_KEY` | Clé API Resend | [Dashboard Resend](https://resend.com/api-keys) |
| `TURNSTILE_SITE_KEY` | Clé publique Turnstile | [Dashboard Cloudflare](https://dash.cloudflare.com) |
| `TURNSTILE_SECRET_KEY` | Clé secrète Turnstile | [Dashboard Cloudflare](https://dash.cloudflare.com) |
| `FROM_EMAIL` | Email expéditeur | `noreply@betta.black` |
| `TO_EMAIL` | Email destinataire | `contact@betta.black` |

## 🚀 Récupérer les IDs Vercel

### Méthode 1 : Via Vercel CLI
```bash
# Connectez-vous à Vercel
vercel login

# Dans votre projet
vercel link

# Les IDs seront dans .vercel/project.json
cat .vercel/project.json
```

### Méthode 2 : Depuis le Dashboard
1. Allez sur [vercel.com/dashboard](https://vercel.com/dashboard)
2. Cliquez sur votre projet
3. Settings > General
4. Copiez `Project ID`
5. Pour `ORG_ID` : Settings > Account → Team ID

## 📋 Étapes de configuration

1. **Créer un token Vercel** :
   - [vercel.com/account/tokens](https://vercel.com/account/tokens)
   - Créer un nouveau token
   - Copier la valeur

2. **Ajouter les secrets GitHub** :
   - GitHub → Repository → Settings
   - Secrets and variables → Actions
   - New repository secret
   - Ajouter chaque secret de la liste

3. **Tester** :
   - Faire un push sur `main`
   - Vérifier l'action dans l'onglet Actions

## ✅ Ce que fait la GitHub Action

- 🔨 **Build local** : npm run build
- 🚀 **Build Vercel** : vercel build --prod
- 📦 **Deploy** : vercel deploy --prebuilt --prod
- 💬 **Comment PR** : Ajoute l'URL de preview sur les PR
- 📊 **Summary** : Résumé dans l'onglet Actions

**Après configuration, vous verrez tous les logs de build Vercel directement dans GitHub Actions !** 🎉