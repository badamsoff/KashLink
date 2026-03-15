# Guide de Configuration KashLink

## 1. Configuration Supabase

### Créer un projet Supabase

1. Allez sur [supabase.com](https://supabase.com)
2. Créez un nouveau projet
3. Notez votre `Project URL` et `anon public key`

### Configurer la base de données

1. Allez dans l'éditeur SQL de Supabase
2. Copiez et exécutez le contenu de `supabase-schema.sql`
3. Cela créera toutes les tables nécessaires avec RLS (Row Level Security)

### Configurer l'authentification

1. Dans Supabase, allez dans **Authentication > Providers**
2. Activez **Email** et **Google** OAuth
3. Pour Google OAuth :
   - Créez un projet Google Cloud
   - Activez Google+ API
   - Créez des credentials OAuth 2.0
   - Ajoutez les credentials dans Supabase

## 2. Configuration Flutterwave

### Créer un compte Flutterwave

1. Inscrivez-vous sur [flutterwave.com](https://flutterwave.com)
2. Vérifiez votre compte
3. Obtenez vos clés API (Test et Live)

### Configurer le Webhook

1. Dans le dashboard Flutterwave, allez dans **Settings > Webhooks**
2. Ajoutez l'URL : `https://votre-domaine.com/api/flutterwave/webhook`
3. Notez votre **Secret Hash**

## 3. Variables d'environnement

Créez un fichier `.env.local` à la racine du projet :

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=votre_cle_publique

# Flutterwave
NEXT_PUBLIC_FLUTTERWAVE_PUBLIC_KEY=FLWPUBK_TEST-xxxxx
FLUTTERWAVE_SECRET_KEY=FLWSEC_TEST-xxxxx
FLUTTERWAVE_SECRET_HASH=votre_secret_hash

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 4. Installation et démarrage

```bash
# Installer les dépendances
bun install

# Démarrer le serveur de développement
bun run dev
```

L'application sera accessible sur `http://localhost:3000`

## 5. Test de paiement

Pour tester les paiements avec Flutterwave en mode test :

**Carte de test :**
- Numéro : 5531886652142950
- CVV : 564
- Expiration : 09/32
- Pin : 3310
- OTP : 12345

## 6. Déploiement

### Vercel (recommandé)

```bash
# Installer Vercel CLI
bun add -g vercel

# Déployer
vercel
```

Ajoutez vos variables d'environnement dans Vercel Dashboard.

## 7. Fonctionnalités

### Pour créer un lien de paiement :

1. Créez un compte
2. Allez dans "Mes liens"
3. Cliquez sur "Nouveau lien"
4. Remplissez les informations
5. Partagez le lien généré ou le QR code

### Structure des URLs :

- Landing page : `/`
- Connexion : `/auth/login`
- Inscription : `/auth/signup`
- Dashboard : `/dashboard`
- Mes liens : `/dashboard/links`
- Transactions : `/dashboard/transactions`
- Page de paiement : `/p/[slug]` (exemple: `/p/logo-design`)

## Support

Pour toute question, contactez support@kashlink.app
