# 📦 CargoExpress - Guide d'Installation Détaillé

Application hybride de transport de marchandises avec triporteurs et mini-camionnettes Honda pour iOS et Android.

---

## 📋 Table des Matières

1. [Prérequis](#prérequis)
2. [Installation Locale (Développement)](#installation-locale-développement)
3. [Déploiement en Production](#déploiement-en-production)
4. [Installation Mobile (PWA)](#installation-mobile-pwa)
5. [Création d'une APK Android](#création-dune-apk-android)
6. [Configuration](#configuration)
7. [Dépannage](#dépannage)

---

## 🔧 Prérequis

Avant de commencer, assurez-vous d'avoir installé:

### Pour le Développement Local
- **Node.js** version 18.x ou supérieure
  - Téléchargement: https://nodejs.org/
  - Vérifier la version: `node --version`
- **npm** ou **yarn** (gestionnaire de paquets)
  - npm est inclus avec Node.js
  - Vérifier: `npm --version`
- **Git** (optionnel, pour cloner depuis GitHub)
  - Téléchargement: https://git-scm.com/

### Pour la Création d'APK
- **Android Studio** (pour générer l'APK)
  - Téléchargement: https://developer.android.com/studio
- **Java JDK** version 11 ou supérieure
  - Téléchargement: https://www.oracle.com/java/technologies/downloads/

---

## 💻 Installation Locale (Développement)

### Étape 1: Télécharger le Projet

**Option A: Depuis v0 (Recommandé)**
1. Dans l'interface v0, cliquez sur les **trois points (⋮)** en haut à droite
2. Sélectionnez **"Download ZIP"**
3. Enregistrez le fichier sur votre ordinateur
4. Extrayez le fichier ZIP dans un dossier de votre choix

**Option B: Depuis GitHub (si disponible)**
```bash
git clone https://github.com/votre-compte/cargoexpress.git
cd cargoexpress
```

### Étape 2: Ouvrir le Terminal

**Sur Windows:**
- Ouvrez le dossier du projet
- Maintenez **Shift** + Clic droit dans le dossier
- Sélectionnez **"Ouvrir PowerShell ici"** ou **"Ouvrir une fenêtre de commandes ici"**

**Sur Mac/Linux:**
- Ouvrez le Terminal
- Naviguez vers le dossier:
```bash
cd chemin/vers/cargoexpress
```

### Étape 3: Installer les Dépendances

Exécutez la commande suivante (cela peut prendre 2-5 minutes):

```bash
npm install
```

**Que fait cette commande?**
- Télécharge toutes les bibliothèques nécessaires (Next.js, React, Tailwind CSS, etc.)
- Crée un dossier `node_modules` avec toutes les dépendances
- Prépare l'environnement de développement

### Étape 4: Lancer l'Application

```bash
npm run dev
```

**Résultat attendu:**
```
✓ Ready in 2.3s
○ Local:        http://localhost:3000
○ Network:      http://192.168.1.X:3000
```

### Étape 5: Ouvrir l'Application

1. Ouvrez votre navigateur web (Chrome, Firefox, Safari, Edge)
2. Allez à l'adresse: **http://localhost:3000**
3. Vous devriez voir l'écran d'accueil de CargoExpress

**🎉 Félicitations! L'application fonctionne en local.**

### Arrêter l'Application

Dans le terminal, appuyez sur **Ctrl + C** (Windows/Linux) ou **Cmd + C** (Mac)

---

## 🚀 Déploiement en Production

### Méthode 1: Depuis v0 (Le Plus Simple)

1. Dans l'interface v0, cliquez sur le bouton **"Publish"** en haut à droite
2. Connectez-vous avec votre compte Vercel (ou créez-en un gratuitement)
3. Choisissez un nom pour votre projet (exemple: `cargoexpress-ma`)
4. Cliquez sur **"Deploy"**
5. Attendez 1-2 minutes pendant le déploiement
6. Votre application sera disponible à: `https://votre-nom-projet.vercel.app`

**Avantages:**
- ✅ Gratuit
- ✅ HTTPS automatique (sécurisé)
- ✅ Mises à jour automatiques
- ✅ Performance optimale

### Méthode 2: Via Vercel CLI

**Installation de Vercel CLI:**
```bash
npm install -g vercel
```

**Connexion à Vercel:**
```bash
vercel login
```

**Déploiement:**
```bash
# Dans le dossier du projet
vercel

# Suivez les instructions à l'écran:
# - Confirmer le dossier du projet
# - Connecter à votre compte
# - Choisir un nom de projet
```

**Déploiement en Production:**
```bash
vercel --prod
```

### Méthode 3: Via GitHub + Vercel

1. **Créer un Repository GitHub:**
   - Allez sur https://github.com/new
   - Créez un nouveau repository
   - Nommez-le `cargoexpress`

2. **Pousser le Code:**
```bash
# Dans le dossier du projet
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/votre-compte/cargoexpress.git
git push -u origin main
```

3. **Connecter à Vercel:**
   - Allez sur https://vercel.com
   - Cliquez sur **"New Project"**
   - Importez votre repository GitHub
   - Cliquez sur **"Deploy"**

**Avantages:**
- ✅ Déploiement automatique à chaque modification
- ✅ Historique des versions
- ✅ Rollback facile

---

## 📱 Installation Mobile (PWA)

Une fois votre application déployée, les utilisateurs peuvent l'installer comme une vraie application.

### Installation sur Android

1. **Ouvrir l'Application:**
   - Ouvrez Chrome sur Android
   - Allez sur `https://votre-application.vercel.app`

2. **Installer:**
   - Une bannière apparaît: **"Ajouter à l'écran d'accueil"**
   - Appuyez sur **"Ajouter"**
   - OU
   - Appuyez sur les **trois points (⋮)** dans Chrome
   - Sélectionnez **"Ajouter à l'écran d'accueil"**
   - Confirmez en appuyant sur **"Ajouter"**

3. **Lancer l'Application:**
   - Une icône CargoExpress apparaît sur votre écran d'accueil
   - Appuyez dessus pour ouvrir l'application en plein écran

### Installation sur iOS (iPhone/iPad)

1. **Ouvrir l'Application:**
   - Ouvrez **Safari** sur iOS (PAS Chrome!)
   - Allez sur `https://votre-application.vercel.app`

2. **Installer:**
   - Appuyez sur le bouton **Partager** (icône carré avec une flèche vers le haut) en bas
   - Faites défiler vers le bas
   - Appuyez sur **"Sur l'écran d'accueil"**
   - Modifiez le nom si nécessaire
   - Appuyez sur **"Ajouter"** en haut à droite

3. **Lancer l'Application:**
   - Une icône CargoExpress apparaît sur votre écran d'accueil
   - Appuyez dessus pour ouvrir l'application

**⚠️ Important pour iOS:**
- Utilisez **Safari**, pas Chrome ou Firefox
- L'icône peut mettre quelques secondes à apparaître

---

## 📦 Création d'une APK Android

Pour créer un fichier APK installable sur n'importe quel téléphone Android:

### Prérequis
- Node.js installé
- Android Studio installé
- Java JDK 11+ installé

### Étape 1: Préparer le Projet

```bash
# Dans le dossier du projet
npm install @capacitor/core @capacitor/cli
```

### Étape 2: Initialiser Capacitor

```bash
npx cap init
```

Répondez aux questions:
- **App name:** CargoExpress
- **App package ID:** com.cargoexpress.app (utilisez votre propre domaine)
- **Web asset directory:** out

### Étape 3: Modifier next.config.mjs

Le fichier est déjà configuré. Décommentez la ligne:
```javascript
output: 'export',
```

### Étape 4: Construire l'Application

```bash
npm run build
npx cap add android
npx cap sync
```

### Étape 5: Ouvrir dans Android Studio

```bash
npx cap open android
```

**Android Studio s'ouvre:**
1. Attendez que Gradle synchronise (5-10 minutes la première fois)
2. Cliquez sur **Build > Generate Signed Bundle / APK**
3. Sélectionnez **APK**
4. Créez une clé de signature (ou utilisez une existante)
5. Cliquez sur **Finish**

### Étape 6: Récupérer l'APK

L'APK se trouve dans:
```
android/app/build/outputs/apk/release/app-release.apk
```

**Installation:**
1. Copiez le fichier APK sur votre téléphone
2. Ouvrez le fichier APK
3. Autorisez l'installation depuis des sources inconnues
4. Installez l'application

### Script Automatique (Windows)

Le projet inclut un script automatique:
```bash
.\scripts\build-apk.bat
```

### Script Automatique (Mac/Linux)

```bash
chmod +x scripts/build-apk.sh
./scripts/build-apk.sh
```

---

## ⚙️ Configuration

### Variables d'Environnement (Optionnel)

Créez un fichier `.env.local` à la racine du projet:

```env
# Exemple de configuration
NEXT_PUBLIC_APP_NAME=CargoExpress
NEXT_PUBLIC_APP_URL=https://votre-app.vercel.app

# Si vous intégrez des services externes plus tard
# NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=votre_clé_api
# NEXT_PUBLIC_FIREBASE_API_KEY=votre_clé_firebase
```

### Personnalisation

**Changer le Nom de l'Application:**
1. Modifiez `/app/layout.tsx` (ligne `title`)
2. Modifiez `/public/manifest.json` (ligne `name`)

**Changer les Couleurs:**
1. Modifiez `/app/globals.css` (section `:root`)
2. Ajustez les valeurs des variables CSS

**Changer le Logo:**
1. Remplacez les fichiers dans `/public/`
2. Gardez les mêmes noms de fichiers

---

## 🔧 Dépannage

### Erreur: "Port 3000 déjà utilisé"

**Solution:**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <numéro_PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

OU changez le port:
```bash
npm run dev -- -p 3001
```

### Erreur: "Module not found"

**Solution:**
```bash
# Supprimer node_modules et réinstaller
rm -rf node_modules
rm package-lock.json
npm install
```

### L'Application ne se Met Pas à Jour

**Solution:**
1. Videz le cache du navigateur (Ctrl + Shift + Delete)
2. Rechargez la page (Ctrl + Shift + R)
3. Ou utilisez le mode incognito

### Erreur lors de la Construction de l'APK

**Solution 1: Vérifier Java**
```bash
java -version
# Devrait afficher Java 11 ou supérieur
```

**Solution 2: Nettoyer Gradle**
```bash
cd android
./gradlew clean
cd ..
npx cap sync
```

### L'Application PWA ne S'Installe Pas

**Vérifications:**
- ✅ L'application est servie en HTTPS (pas HTTP)
- ✅ Le fichier `manifest.json` existe
- ✅ Vous utilisez Chrome (Android) ou Safari (iOS)
- ✅ Vous êtes sur le domaine principal (pas localhost)

---

## 📞 Support

### Problèmes Courants

**Q: L'application est lente**
R: 
- Videz le cache du navigateur
- Vérifiez votre connexion internet
- Essayez un autre navigateur

**Q: Je ne vois pas mes modifications**
R:
- Rechargez la page avec Ctrl + Shift + R
- Arrêtez et relancez le serveur de développement
- Vérifiez que vous avez enregistré les fichiers

**Q: L'application ne fonctionne pas hors ligne**
R:
- L'application doit d'abord être chargée en ligne une fois
- Vérifiez que le service worker est activé
- Les PWA nécessitent HTTPS pour fonctionner hors ligne

### Ressources Utiles

- **Documentation Next.js:** https://nextjs.org/docs
- **Documentation Capacitor:** https://capacitorjs.com/docs
- **Documentation Vercel:** https://vercel.com/docs
- **Support Vercel:** https://vercel.com/help

---

## 🎯 Résumé des Commandes

### Développement
```bash
npm install              # Installer les dépendances
npm run dev             # Lancer en développement
npm run build           # Construire pour production
npm start               # Lancer la version production
```

### Mobile
```bash
npm run build:mobile    # Construire pour mobile
npx cap add android     # Ajouter la plateforme Android
npx cap sync            # Synchroniser les fichiers
npx cap open android    # Ouvrir dans Android Studio
```

### Déploiement
```bash
vercel                  # Déployer sur Vercel (preview)
vercel --prod           # Déployer en production
```

---

## ✅ Checklist d'Installation

- [ ] Node.js installé (version 18+)
- [ ] Projet téléchargé et extrait
- [ ] `npm install` exécuté avec succès
- [ ] Application lancée localement (`npm run dev`)
- [ ] Application accessible sur http://localhost:3000
- [ ] Application déployée sur Vercel
- [ ] Application testée sur mobile
- [ ] PWA installée sur téléphone (optionnel)
- [ ] APK créée (optionnel)

---

**🚀 Vous êtes prêt! Votre application CargoExpress est maintenant opérationnelle.**

Pour toute question ou problème, consultez la section Dépannage ci-dessus.
