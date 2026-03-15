# KashLink 🔗💰

**Plateforme SaaS moderne pour créer des liens de paiement simples et professionnels.**

KashLink permet aux freelances, créateurs et petites entreprises de recevoir des paiements facilement via des liens personnalisés et des QR codes.

![KashLink](https://img.shields.io/badge/Next.js-15-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-cyan) ![Supabase](https://img.shields.io/badge/Supabase-green) ![Flutterwave](https://img.shields.io/badge/Flutterwave-orange)

## ✨ Fonctionnalités principales

- 🔗 **Liens de paiement personnalisés** - Créez des liens en quelques clics
- 💳 **Paiements Flutterwave** - Carte, Mobile Money, Virement
- 📱 **QR Codes automatiques** - Un QR code pour chaque lien
- 📊 **Tableau de bord** - Suivez vos transactions en temps réel
- 🎨 **Design minimaliste** - Interface moderne et professionnelle
- 🌍 **Multi-devises** - XOF, USD, EUR et plus
- 🔐 **Authentification sécurisée** - Email + Google OAuth
- 📄 **Générateur d'affiches** - Créez des visuels partageables

## 🚀 Démarrage rapide

### Prérequis

- Node.js 18+ ou Bun
- Compte Supabase
- Compte Flutterwave

### Installation

```bash
# Cloner le projet
git clone https://github.com/votre-username/kashlink.git
cd kashlink

# Installer les dépendances
bun install

# Copier le fichier d'environnement
cp .env.example .env.local

# Configurer vos variables d'environnement
# Voir SETUP.md pour les détails

# Démarrer le serveur de développement
bun run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 📖 Documentation

- **[SETUP.md](SETUP.md)** - Guide complet de configuration
- **[FEATURES.md](FEATURES.md)** - Liste complète des fonctionnalités
- **[supabase-schema.sql](supabase-schema.sql)** - Schéma de base de données

## 🛠️ Stack technique

- **Frontend** : Next.js 14, React, TypeScript
- **Styling** : TailwindCSS, shadcn/ui, Framer Motion
- **Backend** : Supabase (PostgreSQL + Auth + RLS)
- **Paiements** : Flutterwave
- **Déploiement** : Vercel

## 📱 Pages

- `/` - Landing page
- `/auth/login` - Connexion
- `/auth/signup` - Inscription
- `/dashboard` - Tableau de bord
- `/dashboard/links` - Mes liens de paiement
- `/dashboard/transactions` - Historique des paiements
- `/dashboard/settings` - Paramètres
- `/p/[slug]` - Page de paiement publique

## 🎨 Design System

- **Couleur principale** : Noir profond (#0F172A)
- **Couleur accent** : Vert menthe (#99FFCC)
- **Style** : Minimaliste, moderne, professionnel
- **Typographie** : Geist Sans

## 🔐 Configuration

### 1. Supabase

Créez les tables avec le schéma SQL fourni :

```bash
# Copiez le contenu de supabase-schema.sql
# Collez-le dans l'éditeur SQL de Supabase
```

### 2. Flutterwave

Obtenez vos clés API et configurez le webhook :

```
URL Webhook: https://votre-domaine.com/api/flutterwave/webhook
```

### 3. Variables d'environnement

Créez `.env.local` avec vos clés :

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=votre_cle
NEXT_PUBLIC_FLUTTERWAVE_PUBLIC_KEY=FLWPUBK_TEST-xxxxx
```

Voir `SETUP.md` pour plus de détails.

## 🚀 Déploiement

### Vercel (recommandé)

```bash
vercel
```

Ajoutez vos variables d'environnement dans le dashboard Vercel.

## 📄 Licence

MIT

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une PR.

## 💬 Support

Pour toute question : support@kashlink.app

---

Fait avec ❤️ pour les freelances africains
