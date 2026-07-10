# Guide Détaillé - Générer et Tester l'APK CargoExpress

Ce guide vous accompagne étape par étape pour créer une version APK testable de votre application CargoExpress.

---

## 🚀 MÉTHODE 1 : Installation PWA (LA PLUS RAPIDE - 5 MINUTES)

**Aucune compétence technique requise. Parfait pour tester immédiatement.**

### Étape 1 : Déployer l'application en ligne

1. **Dans v0.dev**, cliquez sur le bouton **"Publish"** en haut à droite
2. Attendez 2-3 minutes que le déploiement se termine
3. Vous recevrez une URL comme : `https://cargoexpress-xyz123.vercel.app`
4. Copiez cette URL

### Étape 2 : Installer sur Android

1. **Sur votre téléphone Android**, ouvrez Chrome
2. Allez sur l'URL de votre application (celle que vous avez copiée)
3. Attendez que la page se charge complètement
4. Cliquez sur le menu ⋮ (trois points en haut à droite)
5. Sélectionnez **"Installer l'application"** ou **"Ajouter à l'écran d'accueil"**
6. Confirmez l'installation
7. **L'icône CargoExpress apparaît sur votre écran d'accueil !**

### Étape 3 : Tester l'application

- Ouvrez l'app depuis votre écran d'accueil
- Elle s'ouvre en plein écran comme une vraie application native
- Fonctionne même hors ligne après le premier chargement
- Utilisez la caméra pour prendre des photos de marchandises
- Testez la géolocalisation pour les points de collecte

**Avantages :**
- ✅ Installation en 5 minutes
- ✅ Aucun outil à installer
- ✅ Fonctionne immédiatement
- ✅ Accès caméra et GPS
- ✅ Mises à jour automatiques

**Inconvénients :**
- ❌ Ne peut pas être distribué sur Google Play Store
- ❌ Nécessite une connexion internet pour la première installation

---

## 🔧 MÉTHODE 2 : APK avec Capacitor (POUR DISTRIBUER)

**Pour créer une vraie APK distribuable. Nécessite Android Studio.**

### Prérequis

**À installer sur votre ordinateur :**

1. **Node.js 18+**
   - Téléchargez : https://nodejs.org/
   - Vérifiez l'installation : `node -v` (doit afficher v18.x ou supérieur)

2. **Android Studio**
   - Téléchargez : https://developer.android.com/studio
   - Taille : ~1 GB
   - Installation : Suivez l'assistant, installez le SDK Android

3. **Java JDK 17**
   - Téléchargez : https://adoptium.net/
   - Choisissez "Temurin 17 (LTS)"

### Étape 1 : Préparer le projet

```bash
# 1. Télécharger et extraire le projet depuis v0
# (Cliquez sur ⋮ > Download ZIP dans v0)

# 2. Ouvrir un terminal dans le dossier du projet
cd chemin/vers/cargoexpress

# 3. Installer les dépendances
npm install

# 4. Installer Capacitor
npm install @capacitor/core @capacitor/cli @capacitor/android
```

### Étape 2 : Configurer pour mobile

**Modifiez `next.config.mjs` :**

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  output: 'export',  // ⚠️ Décommentez cette ligne
  trailingSlash: true,
}

export default nextConfig
```

### Étape 3 : Build et initialiser Android

```bash
# 1. Créer le build statique
npm run build

# 2. Initialiser Capacitor (première fois seulement)
npx cap init CargoExpress com.cargoexpress.app --web-dir=out

# 3. Ajouter la plateforme Android
npm run android:add

# 4. Synchroniser les fichiers
npm run android:sync
```

### Étape 4 : Configurer Android Studio

```bash
# Ouvrir le projet Android dans Android Studio
npm run android:open
```

**Dans Android Studio :**

1. Attendez que le projet se charge (peut prendre 5-10 minutes la première fois)
2. Un message "Gradle Sync" apparaîtra - cliquez sur **"Sync Now"**
3. Attendez la fin de la synchronisation

### Étape 5 : Générer l'APK de debug

**Option A - Avec Android Studio (Interface graphique) :**

1. Dans le menu : **Build > Build Bundle(s) / APK(s) > Build APK(s)**
2. Attendez la compilation (2-5 minutes)
3. Une notification apparaît en bas : **"APK(s) generated successfully"**
4. Cliquez sur **"locate"** pour trouver l'APK
5. L'APK est dans : `android/app/build/outputs/apk/debug/app-debug.apk`

**Option B - En ligne de commande :**

```bash
# Depuis le dossier du projet
cd android
./gradlew assembleDebug

# L'APK est créé dans :
# android/app/build/outputs/apk/debug/app-debug.apk
```

### Étape 6 : Installer l'APK sur votre téléphone

**Méthode USB (Recommandé) :**

1. **Sur votre téléphone :**
   - Allez dans Paramètres > À propos du téléphone
   - Tapez 7 fois sur "Numéro de build"
   - Options développeur activées !
   - Allez dans Paramètres > Options développeur
   - Activez **"Débogage USB"**

2. **Connectez votre téléphone au PC avec un câble USB**

3. **Dans Android Studio :**
   - Cliquez sur le bouton ▶️ (Run) en haut
   - Sélectionnez votre appareil dans la liste
   - L'app s'installe et se lance automatiquement

**Méthode fichier APK :**

1. Copiez `app-debug.apk` sur votre téléphone (via USB, email, ou cloud)
2. Sur le téléphone, ouvrez le fichier APK
3. Autorisez "Installation d'applications inconnues" si demandé
4. Cliquez sur **"Installer"**
5. Une fois installé, ouvrez CargoExpress !

### Étape 7 : Tester l'application

Vérifiez que tout fonctionne :

- ✅ Lancement de l'application
- ✅ Changement de langue (FR/AR/EN)
- ✅ Sélection sur carte (points de collecte)
- ✅ Prise de photo (marchandise)
- ✅ Upload de documents (pour livreurs)
- ✅ Formulaire de livraison
- ✅ Manutention avec nombre de personnes

---

## 📦 MÉTHODE 3 : PWA Builder (EN LIGNE, SANS OUTILS)

**Créer une APK sans installer Android Studio. Utilise un service en ligne.**

### Étape 1 : Déployer l'application

```bash
# Méthode 1 : Via v0.dev
# Cliquez sur "Publish" et obtenez votre URL

# Méthode 2 : Via Vercel CLI
npm install -g vercel
vercel login
vercel --prod

# Vous obtenez une URL : https://votre-app.vercel.app
```

### Étape 2 : Générer l'APK avec PWA Builder

1. Allez sur : **https://www.pwabuilder.com**
2. Entrez votre URL déployée : `https://votre-app.vercel.app`
3. Cliquez sur **"Start"**
4. PWA Builder analyse votre application (30 secondes)
5. Cliquez sur l'onglet **"Publish"**
6. Sélectionnez **"Android"**
7. Cliquez sur **"Generate Package"**
8. Options recommandées :
   - Package ID : `com.cargoexpress.app`
   - App name : `CargoExpress`
   - Theme color : `#6366f1`
   - Background color : `#ffffff`
9. Cliquez sur **"Generate"**
10. Téléchargez le fichier ZIP généré (contient l'APK)

### Étape 3 : Installer l'APK

1. Extrayez le fichier ZIP téléchargé
2. Trouvez le fichier `.apk` ou `.aab`
3. Transférez-le sur votre téléphone Android
4. Ouvrez-le et installez

**Avantages :**
- ✅ Pas besoin d'Android Studio
- ✅ Process entièrement en ligne
- ✅ APK signée et prête

**Inconvénients :**
- ❌ Moins de contrôle sur la configuration
- ❌ Nécessite une application déployée

---

## 🏪 MÉTHODE 4 : Publier sur Google Play Store (DISTRIBUTION PUBLIQUE)

**Pour distribuer votre application au grand public.**

### Prérequis

1. **Compte développeur Google Play**
   - Coût : 25 USD (paiement unique)
   - Inscription : https://play.google.com/console
   - Délai de validation : 24-48h

### Étape 1 : Créer une APK de production signée

**Dans Android Studio :**

1. Menu : **Build > Generate Signed Bundle / APK**
2. Sélectionnez **"APK"**
3. Cliquez sur **"Create new..."** pour créer un keystore
4. Remplissez les informations :
   - Key store path : Choisissez un emplacement sûr
   - Password : Créez un mot de passe fort
   - Key alias : `cargoexpress`
   - Validity : `25` ans
   - Remplissez les informations (Organization, City, etc.)
5. Cliquez sur **"Next"**
6. Sélectionnez **"release"**
7. Cochez **"V1 and V2"** signature
8. Cliquez sur **"Finish"**
9. L'APK signée est dans : `android/app/release/app-release.apk`

**⚠️ IMPORTANT :** Sauvegardez votre fichier `.jks` (keystore) et les mots de passe dans un endroit sûr ! Vous en aurez besoin pour toutes les futures mises à jour.

### Étape 2 : Préparer les assets du Play Store

Créez les éléments suivants :

1. **Icône de l'application** (512x512 px)
2. **Bannière** (1024x500 px)
3. **Captures d'écran** (minimum 2) :
   - Téléphone : 1080x1920 px
   - Tablette : 1536x2048 px
4. **Description courte** (80 caractères max)
5. **Description complète** (4000 caractères max)

### Étape 3 : Créer l'application sur Play Console

1. Connectez-vous à https://play.google.com/console
2. Cliquez sur **"Créer une application"**
3. Remplissez :
   - Nom : `CargoExpress`
   - Langue par défaut : `Français`
   - Type : `Application`
   - Gratuit/Payant : `Gratuit`
4. Acceptez les conditions
5. Cliquez sur **"Créer l'application"**

### Étape 4 : Uploader l'APK

1. Dans le menu latéral : **Production > Versions**
2. Cliquez sur **"Créer une version"**
3. Cliquez sur **"Importer"** et sélectionnez votre `app-release.apk`
4. Remplissez les notes de version (nouveautés)
5. Cliquez sur **"Enregistrer"**

### Étape 5 : Compléter la fiche du Store

**Fiche du Store :**

1. Téléchargez l'icône et les captures d'écran
2. Écrivez la description :

```
Description courte :
Transport de marchandises rapide avec triporteurs et mini-camionnettes Honda

Description complète :
CargoExpress est votre solution de transport de marchandises de confiance.

🚚 FONCTIONNALITÉS :
• Livraison avec triporteurs et mini-camionnettes Honda
• Sélection sur carte interactive
• Prise de photo des marchandises
• Manutention avec aide supplémentaire
• Suivi en temps réel
• Support multilingue (FR/AR/EN)
• Paiement sécurisé

👤 POUR LES EXPÉDITEURS :
Envoyez vos marchandises rapidement et en toute sécurité

🚗 POUR LES LIVREURS :
Gagnez de l'argent avec des horaires flexibles
```

3. Catégorie : **Affaires**
4. Contact email : votre email
5. Politique de confidentialité : URL requise

**Classification du contenu :**

1. Questionnaire sur le contenu
2. Répondez honnêtement aux questions
3. L'application sera classée selon vos réponses

### Étape 6 : Soumettre pour révision

1. Vérifiez que tout est complété (✅ vert sur tous les items)
2. Cliquez sur **"Examiner la version"**
3. Cliquez sur **"Déployer en production"**
4. Confirmation : Cliquez sur **"Déployer"**

### Étape 7 : Attendre l'approbation

- ⏱️ Délai : 1-3 jours ouvrables
- 📧 Vous recevrez un email quand l'app sera publiée
- 🔄 Si rejetée : corrigez les problèmes et resoumettez

---

## 🐛 DÉPANNAGE

### Problème : "Gradle sync failed"

**Solution :**

```bash
cd android
./gradlew clean
./gradlew build
```

### Problème : "SDK not found"

**Solution :**

1. Ouvrez Android Studio
2. Menu : **Tools > SDK Manager**
3. Installez "Android SDK Platform 33"
4. Installez "Android SDK Build-Tools 33.x.x"

### Problème : "App not installed" sur Android

**Solution :**

1. Désinstallez l'ancienne version si présente
2. Activez "Sources inconnues" dans les paramètres
3. Réessayez l'installation

### Problème : "Caméra ne fonctionne pas"

**Solution :**

Vérifiez les permissions dans `android/app/src/main/AndroidManifest.xml` :

```xml
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
```

### Problème : "Maps ne s'affiche pas"

**Solution :**

La carte actuelle utilise OpenStreetMap (gratuit). Pour Google Maps :

1. Obtenez une API Key : https://console.cloud.google.com/
2. Ajoutez dans `android/app/src/main/AndroidManifest.xml` :

```xml
<meta-data
    android:name="com.google.android.geo.API_KEY"
    android:value="VOTRE_API_KEY" />
```

---

## 📊 COMPARAISON DES MÉTHODES

| Méthode | Temps | Difficulté | Distribution | Recommandé pour |
|---------|-------|------------|--------------|-----------------|
| **PWA Direct** | 5 min | Facile | Non | Test rapide |
| **Capacitor** | 1h | Moyen | Oui | Distribution privée |
| **PWA Builder** | 15 min | Facile | Oui | Sans outils locaux |
| **Play Store** | 2-3 jours | Difficile | Oui | Public large |

---

## 🎯 RECOMMANDATION

**Pour tester maintenant :** Utilisez la **Méthode 1 (PWA Direct)**
- Installation en 5 minutes
- Fonctionne immédiatement
- Pas besoin d'outils

**Pour distribuer à un petit groupe :** Utilisez la **Méthode 2 (Capacitor)**
- APK partageable
- Contrôle total
- Pas de frais

**Pour le grand public :** Utilisez la **Méthode 4 (Play Store)**
- Crédibilité maximale
- Mises à jour automatiques
- Découvrabilité

---

## 📞 BESOIN D'AIDE ?

Si vous rencontrez des problèmes :

1. Vérifiez que toutes les dépendances sont installées
2. Assurez-vous que votre version de Node.js est 18+
3. Redémarrez Android Studio après les changements
4. Consultez la documentation officielle de Capacitor : https://capacitorjs.com

---

Bonne chance avec votre application CargoExpress ! 🚚📦
