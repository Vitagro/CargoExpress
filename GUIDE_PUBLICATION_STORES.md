# 📱 Guide de Publication CargoExpress sur les Stores

## 🎯 Vue d'ensemble

Ce guide vous accompagne dans la publication de CargoExpress sur **Google Play Store** (Android) et **Apple App Store** (iOS).

---

## 📋 Prérequis

### Comptes développeur requis

1. **Google Play Console** (Android)
   - Coût : 25$ (paiement unique)
   - Inscription : https://play.google.com/console/signup
   - Délai validation : Quelques heures

2. **Apple Developer Program** (iOS)
   - Coût : 99$/an
   - Inscription : https://developer.apple.com/programs/
   - Délai validation : 24-48h

### Outils nécessaires

**Pour Android :**
- Android Studio (dernière version)
- JDK 17 ou supérieur
- Node.js 18+

**Pour iOS (Mac uniquement) :**
- Xcode 15+
- macOS Ventura ou supérieur
- CocoaPods
- Certificats Apple

---

## 🤖 PARTIE 1 : Publication Android (Google Play)

### Étape 1 : Préparer l'application

```bash
# 1. Installer les dépendances Capacitor
npm install @capacitor/core @capacitor/cli @capacitor/android

# 2. Configurer Capacitor
npx cap init

# Quand demandé, entrez :
# App name: CargoExpress
# App ID: com.cargoexpress.app
# Web directory: out

# 3. Build Next.js pour production
npm run build

# 4. Ajouter la plateforme Android
npx cap add android

# 5. Copier les fichiers web vers Android
npx cap sync android

# 6. Ouvrir dans Android Studio
npx cap open android
```

### Étape 2 : Configurer les permissions Android

Créez/éditez `android/app/src/main/AndroidManifest.xml` :

```xml
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.cargoexpress.app">

    <!-- Permissions -->
    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
    <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
    <uses-permission android:name="android.permission.CAMERA" />
    <uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
    <uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" 
                     android:maxSdkVersion="32" />
    <uses-permission android:name="android.permission.CALL_PHONE" />
    <uses-permission android:name="android.permission.SEND_SMS" />
    
    <!-- Fonctionnalités -->
    <uses-feature android:name="android.hardware.camera" android:required="false" />
    <uses-feature android:name="android.hardware.location.gps" android:required="false" />

    <application
        android:name=".MainApplication"
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/AppTheme"
        android:usesCleartextTraffic="false">

        <activity
            android:name=".MainActivity"
            android:configChanges="orientation|keyboardHidden|keyboard|screenSize|locale|smallestScreenSize|screenLayout|uiMode"
            android:label="@string/title_activity_main"
            android:launchMode="singleTask"
            android:exported="true"
            android:theme="@style/AppTheme.NoActionBarLaunch">

            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>

            <!-- Deep linking -->
            <intent-filter>
                <action android:name="android.intent.action.VIEW" />
                <category android:name="android.intent.category.DEFAULT" />
                <category android:name="android.intent.category.BROWSABLE" />
                <data android:scheme="cargoexpress" />
            </intent-filter>

        </activity>

        <!-- Provider pour partage de fichiers -->
        <provider
            android:name="androidx.core.content.FileProvider"
            android:authorities="${applicationId}.fileprovider"
            android:exported="false"
            android:grantUriPermissions="true">
            <meta-data
                android:name="android.support.FILE_PROVIDER_PATHS"
                android:resource="@xml/file_paths" />
        </provider>

    </application>

</manifest>
```

### Étape 3 : Créer une clé de signature (Keystore)

```bash
# Créer le dossier pour la clé
mkdir -p android/app

# Générer la clé de signature
keytool -genkey -v -keystore android/app/release.keystore \
  -alias cargoexpress \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000

# Quand demandé, entrez :
# - Mot de passe : [CHOISIR UN MOT DE PASSE FORT - NOTEZ-LE!]
# - Nom : CargoExpress
# - Organisation : Votre société
# - Ville : Casablanca (ou votre ville)
# - État : Casablanca (ou votre région)
# - Code pays : MA
```

**⚠️ TRÈS IMPORTANT : Sauvegardez la clé et le mot de passe !**
- Sans cette clé, vous ne pourrez JAMAIS mettre à jour l'app
- Copiez le fichier `release.keystore` dans un endroit sûr
- Notez le mot de passe dans un gestionnaire de mots de passe

### Étape 4 : Configurer la signature

Créez `android/key.properties` :

```properties
storePassword=[VOTRE_MOT_DE_PASSE]
keyPassword=[VOTRE_MOT_DE_PASSE]
keyAlias=cargoexpress
storeFile=release.keystore
```

**⚠️ Ajoutez `key.properties` au `.gitignore` !**

Éditez `android/app/build.gradle` :

```gradle
android {
    ...
    
    // Avant defaultConfig, ajoutez :
    def keystorePropertiesFile = rootProject.file("key.properties")
    def keystoreProperties = new Properties()
    if (keystorePropertiesFile.exists()) {
        keystoreProperties.load(new FileInputStream(keystorePropertiesFile))
    }

    defaultConfig {
        applicationId "com.cargoexpress.app"
        minSdkVersion 22
        targetSdkVersion 34
        versionCode 1
        versionName "1.0.0"
    }

    signingConfigs {
        release {
            keyAlias keystoreProperties['keyAlias']
            keyPassword keystoreProperties['keyPassword']
            storeFile file(keystoreProperties['storeFile'])
            storePassword keystoreProperties['storePassword']
        }
    }

    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled true
            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
        }
    }
}
```

### Étape 5 : Build APK/AAB de production

```bash
# Dans Android Studio :
# 1. Menu : Build > Generate Signed Bundle / APK
# 2. Sélectionnez "Android App Bundle" (AAB) - RECOMMANDÉ
# 3. Sélectionnez votre keystore (release.keystore)
# 4. Entrez le mot de passe
# 5. Sélectionnez "release"
# 6. Cliquez "Finish"

# Ou en ligne de commande :
cd android
./gradlew bundleRelease

# L'AAB sera dans : android/app/build/outputs/bundle/release/app-release.aab
```

**💡 AAB vs APK :**
- **AAB (Android App Bundle)** : Format recommandé par Google, taille optimisée
- **APK** : Pour distribution directe (tests)

### Étape 6 : Préparer les ressources du Store

**1. Icône de l'application (512x512 px, PNG, 32-bit)**
- Fond transparent ou couleur unie
- Sans ombres portées
- Logo CargoExpress centré

**2. Feature Graphic (1024x500 px)**
- Bannière promotionnelle
- Texte : "CargoExpress - Livraison rapide au Maroc"
- Images : Triporteur + Smartphone

**3. Captures d'écran (minimum 2, maximum 8)**
- **Téléphone** : 1080x1920 px ou 1080x2340 px
- **Tablette (optionnel)** : 1200x1920 px

Screenshots recommandés :
1. Écran d'accueil (choix Expéditeur/Livreur)
2. Formulaire de demande de livraison
3. Carte avec livreurs disponibles
4. Livraison en cours avec suivi
5. Profil livreur avec statistiques

**4. Vidéo de démonstration (optionnel, 30 secondes)**

### Étape 7 : Publier sur Google Play Console

1. **Accédez à https://play.google.com/console/**

2. **Créer une nouvelle application**
   - Nom : CargoExpress
   - Langue par défaut : Français
   - Type : Application
   - Gratuite/Payante : Gratuite

3. **Remplir la fiche du Store**
   
   **Description courte (80 caractères max) :**
   ```
   Livraison rapide au Maroc avec triporteurs et Honda. Simple et fiable.
   ```

   **Description complète (4000 caractères max) :**
   ```
   🚛 CargoExpress - Votre solution de livraison au Maroc

   CargoExpress connecte expéditeurs et livreurs pour un transport de marchandises 
   rapide, fiable et économique à travers le Maroc.

   ✨ POUR LES EXPÉDITEURS :
   • Demande de livraison en quelques clics
   • Proposez votre prix
   • Suivi GPS en temps réel
   • Livreurs vérifiés et notés
   • Paiement sécurisé
   • Support client 24/7

   🚚 POUR LES LIVREURS :
   • Horaires flexibles
   • Gagnez selon vos disponibilités
   • Acceptez les livraisons qui vous conviennent
   • Paiement instantané
   • Application simple et intuitive

   🎯 TYPES DE VÉHICULES :
   • Triporteurs (jusqu'à 250 kg)
   • Honda / Mini-camionnettes (jusqu'à 550 kg)

   📦 MARCHANDISES TRANSPORTÉES :
   • Électroménager
   • Mobilier et meubles
   • Matériaux de construction
   • Colis et cartons
   • Alimentation
   • Et bien plus encore !

   🌍 DISPONIBLE DANS TOUT LE MAROC :
   Casablanca, Rabat, Marrakech, Fès, Tanger, Agadir et toutes les villes.

   💬 CONTACTEZ-NOUS :
   Email : support@cargoexpress.ma
   Téléphone : +212 5XX XX XX XX

   Téléchargez CargoExpress maintenant et simplifiez vos livraisons ! 🚀
   ```

4. **Télécharger les ressources graphiques**
   - Icône de l'application
   - Feature graphic
   - Captures d'écran

5. **Catégorie**
   - Catégorie : Professionnel
   - Balises : Transport, Livraison, Logistique

6. **Coordonnées**
   - Email : support@cargoexpress.ma
   - Site web : https://cargoexpress.ma
   - Numéro de téléphone : +212 5XX XX XX XX

7. **Politique de confidentialité**
   - URL obligatoire : https://cargoexpress.ma/privacy

8. **Contenu de l'application**
   - Classification du contenu : Tout public
   - Publicités : Non (ou Oui si vous en avez)
   - Achats intégrés : Non

9. **Tarification et distribution**
   - Gratuite
   - Pays : Maroc (ou mondial)
   - Contient des publicités : Non

10. **Télécharger l'AAB**
    - Production > Créer une nouvelle version
    - Télécharger `app-release.aab`
    - Notes de version :
      ```
      Version 1.0.0 - Lancement initial
      • Demande de livraison instantanée
      • Suivi GPS en temps réel
      • Communication directe avec livreur
      • Support Triporteurs et Honda
      • Interface en français, arabe et anglais
      ```

11. **Soumettre pour validation**
    - Révision : 1-3 jours
    - Notification par email

---

## 🍎 PARTIE 2 : Publication iOS (App Store)

### Étape 1 : Prérequis macOS

**Installer Xcode :**
```bash
# Via App Store ou :
xcode-select --install

# Installer CocoaPods
sudo gem install cocoapods
```

### Étape 2 : Ajouter la plateforme iOS

```bash
# 1. Build Next.js
npm run build

# 2. Ajouter iOS
npx cap add ios

# 3. Synchroniser
npx cap sync ios

# 4. Ouvrir dans Xcode
npx cap open ios
```

### Étape 3 : Configurer dans Xcode

**1. Sélectionner le projet CargoExpress**

**2. General Tab :**
- Display Name : CargoExpress
- Bundle Identifier : com.cargoexpress.app
- Version : 1.0.0
- Build : 1
- Deployment Target : iOS 13.0

**3. Signing & Capabilities :**
- Team : [Votre compte Apple Developer]
- Automatically manage signing : ✅

**4. Info Tab - Ajouter les permissions :**

Cliquez sur le "+" et ajoutez :

```xml
<key>NSLocationWhenInUseUsageDescription</key>
<string>CargoExpress utilise votre position pour trouver les livreurs à proximité et suivre vos livraisons en temps réel.</string>

<key>NSLocationAlwaysAndWhenInUseUsageDescription</key>
<string>CargoExpress a besoin de votre position même en arrière-plan pour mettre à jour votre trajet pendant les livraisons.</string>

<key>NSCameraUsageDescription</key>
<string>CargoExpress utilise l'appareil photo pour prendre des photos de vos marchandises et documents.</string>

<key>NSPhotoLibraryUsageDescription</key>
<string>CargoExpress accède à vos photos pour télécharger des images de marchandises.</string>

<key>NSPhotoLibraryAddUsageDescription</key>
<string>CargoExpress sauvegarde les photos de vos livraisons dans votre galerie.</string>

<key>NSMicrophoneUsageDescription</key>
<string>CargoExpress utilise le microphone pour les appels avec les livreurs.</string>
```

**5. Capabilities - Ajouter :**
- ✅ Background Modes
  - Location updates
  - Background fetch
- ✅ Push Notifications

### Étape 4 : Créer les certificats Apple

**Via Xcode (automatique - Recommandé) :**
1. Xcode > Preferences > Accounts
2. Ajouter votre Apple ID
3. Manage Certificates > "+" > Apple Distribution
4. Xcode génère automatiquement tout

**Via Developer Portal (manuel) :**
1. https://developer.apple.com/account/
2. Certificates > "+" > iOS Distribution
3. Télécharger et double-cliquer pour installer

### Étape 5 : Créer l'App dans App Store Connect

1. **Accédez à https://appstoreconnect.apple.com/**

2. **My Apps > "+" > New App**
   - Platform : iOS
   - Name : CargoExpress
   - Primary Language : French
   - Bundle ID : com.cargoexpress.app
   - SKU : CARGOEXPRESS001

3. **App Information**
   - Category : Productivity ou Business
   - Content Rights : [Cochez si vous possédez les droits]

### Étape 6 : Préparer les ressources App Store

**1. App Icon (1024x1024 px)**
- Format : PNG, sans transparence
- Logo CargoExpress haute qualité

**2. Screenshots iPhone (obligatoire)**

Tailles requises :
- iPhone 6.5" : 1242x2688 px (iPhone 14 Pro Max)
- iPhone 5.5" : 1242x2208 px (iPhone 8 Plus)

**3. Screenshots iPad (si support iPad)**
- 12.9" : 2048x2732 px
- 10.5" : 1668x2224 px

**Conseil :** Utilisez un outil comme [Shotbot](https://shotbot.io) ou [App Mockup](https://app-mockup.com) pour créer de beaux screenshots avec des cadres d'iPhone.

### Étape 7 : Build et Archive dans Xcode

```bash
# 1. Sélectionner "Any iOS Device (arm64)"

# 2. Product > Archive

# 3. Attendre la compilation (5-10 min)

# 4. Dans Organizer :
#    - Sélectionner l'archive
#    - "Distribute App"
#    - "App Store Connect"
#    - "Upload"
#    - Suivre les instructions
```

### Étape 8 : Finaliser dans App Store Connect

1. **Version Information**
   
   **Description (4000 caractères max) :**
   ```
   🚛 CargoExpress - Livraison rapide au Maroc

   Connectez-vous avec des livreurs professionnels pour transporter vos 
   marchandises rapidement et en toute sécurité à travers le Maroc.

   ✨ FONCTIONNALITÉS PRINCIPALES :

   Pour les Expéditeurs :
   • Demande de livraison en 2 minutes
   • Suivi GPS en temps réel
   • Proposez votre prix
   • Communication directe (appel, SMS, WhatsApp)
   • Historique complet des livraisons
   • Livreurs vérifiés et notés

   Pour les Livreurs :
   • Horaires 100% flexibles
   • Choisissez vos livraisons
   • Paiement instantané
   • Statistiques et gains en temps réel
   • Navigation intégrée

   🚚 VÉHICULES DISPONIBLES :
   • Triporteurs : Idéal pour charges légères
   • Honda / Mini-camionnettes : Pour charges lourdes

   📦 TOUT TYPE DE MARCHANDISES :
   Électroménager, mobilier, construction, alimentation, colis...

   🌍 PARTOUT AU MAROC
   
   Téléchargez maintenant et simplifiez vos livraisons ! 🚀
   ```

   **Keywords (100 caractères max) :**
   ```
   livraison,maroc,triporteur,honda,transport,colis,fret,coursier
   ```

   **Support URL :** https://cargoexpress.ma/support
   **Marketing URL :** https://cargoexpress.ma

2. **App Privacy**
   - Data Types Collected : Location, Contact Info
   - Purpose : App Functionality
   - Linked to User : Yes
   - Used for Tracking : No

3. **App Review Information**
   - First Name / Last Name : Votre nom
   - Email : support@cargoexpress.ma
   - Phone : +212 5XX XX XX XX
   - Demo Account (si nécessaire) :
     - Username : demo@cargoexpress.ma
     - Password : Demo123!
   - Notes :
     ```
     L'application nécessite la localisation pour trouver les livreurs 
     à proximité. Vous pouvez tester avec le compte démo fourni.
     ```

4. **Version Release**
   - Automatic : Dès l'approbation
   - Manual : Vous choisissez la date

5. **Pricing**
   - Price : Free
   - Availability : Morocco (ou monde entier)

6. **Submit for Review**

**Délai de validation Apple : 24-48h en moyenne**

---

## 📊 Optimisations Hybride Avancées

### 1. Performance

**Activer la compression Gzip :**

Créez `next.config.mjs` optimisé :

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  compress: true,
  poweredByHeader: false,
  generateEtags: false,
  
  // Optimisation des fonts
  optimizeFonts: true,
  
  // Optimisation du bundle
  swcMinify: true,
  
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
}

export default nextConfig
```

**Service Worker pour PWA :**

Créez `public/sw.js` :

```javascript
const CACHE_NAME = 'cargoexpress-v1';
const urlsToCache = [
  '/',
  '/offline.html',
  '/manifest.json',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => response || fetch(event.request))
  );
});
```

### 2. Optimisation des images

```bash
# Installer sharp pour optimisation
npm install sharp

# Créer un script d'optimisation
node scripts/optimize-images.js
```

### 3. Réduire la taille du bundle

```bash
# Analyser le bundle
npm install --save-dev @next/bundle-analyzer

# Dans next.config.mjs
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

module.exports = withBundleAnalyzer(nextConfig)

# Analyser
ANALYZE=true npm run build
```

---

## ✅ Checklist avant publication

### Android
- [ ] AAB signé généré
- [ ] Version code et version name corrects
- [ ] Toutes les permissions justifiées
- [ ] Icône 512x512 px prête
- [ ] Feature graphic 1024x500 px prête
- [ ] Minimum 2 screenshots téléphone
- [ ] Description Store complète
- [ ] Politique de confidentialité publiée
- [ ] Email support configuré
- [ ] Keystore sauvegardée en lieu sûr

### iOS
- [ ] Archive uploadée sur App Store Connect
- [ ] Build traité (peut prendre 1h)
- [ ] App icon 1024x1024 px prêt
- [ ] Screenshots toutes tailles
- [ ] Description App Store complète
- [ ] Keywords optimisés
- [ ] Privacy policy URL active
- [ ] Compte démo créé (si requis)
- [ ] Certificats valides

---

## 🚀 Après publication

### Suivi des métriques

**Google Play Console :**
- Installations / Désinstallations
- Évaluations et commentaires
- Crashs et ANR
- Performances

**App Store Connect :**
- Units téléchargés
- Revenus (si payant)
- Crashs
- Évaluations

### Mises à jour

**Android :**
```bash
# 1. Incrémenter versionCode et versionName dans build.gradle
versionCode 2
versionName "1.1.0"

# 2. Build nouvel AAB
./gradlew bundleRelease

# 3. Upload sur Play Console
# Production > Créer une nouvelle version
```

**iOS :**
```bash
# 1. Dans Xcode, incrémenter Version et Build
Version: 1.1.0
Build: 2

# 2. Archive et upload
Product > Archive > Distribute App
```

### Promotion

1. **ASO (App Store Optimization)**
   - Mettre à jour les screenshots régulièrement
   - Répondre à TOUS les commentaires
   - Optimiser les keywords basés sur les recherches

2. **Marketing**
   - Lien court : cargoexpress.ma/app
   - QR Code pour téléchargement
   - Campagnes réseaux sociaux
   - Partenariats avec commerces locaux

---

## 🆘 Dépannage

### Erreur : "App not uploaded"
- Vérifier que le Bundle ID correspond exactement
- Vérifier les certificats de signature
- Nettoyer et rebuild : `Product > Clean Build Folder`

### Erreur : "Invalid keystore"
- Vérifier le mot de passe
- Régénérer la keystore si première publication

### Validation rejetée
- Lire attentivement les notes de review
- Corriger et re-soumettre
- En général résolu en 24h

---

## 📞 Support

**Questions :** support@cargoexpress.ma
**Documentation :** https://cargoexpress.ma/docs

---

Félicitations ! Votre application hybride CargoExpress est maintenant prête pour les stores ! 🎉
