# Guide de Génération APK pour CargoExpress

Ce guide vous explique comment créer une version APK de votre application CargoExpress pour Android.

## Option 1 : Utiliser Capacitor (Recommandé)

Capacitor permet de convertir votre application Next.js en application native Android/iOS.

### Prérequis

- Node.js 16+ installé
- Android Studio installé
- JDK 11+ installé

### Installation et Configuration

1. **Installer Capacitor dans votre projet** :

```bash
npm install @capacitor/core @capacitor/cli
npm install @capacitor/android
npx cap init CargoExpress com.cargoexpress.app --web-dir=out
```

2. **Créer le fichier de configuration Capacitor** :

Créez `capacitor.config.ts` à la racine :

```typescript
import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.cargoexpress.app',
  appName: 'CargoExpress',
  webDir: 'out',
  server: {
    androidScheme: 'https'
  },
  android: {
    buildOptions: {
      keystorePath: undefined,
      keystorePassword: undefined,
      keystoreAlias: undefined,
      keystoreAliasPassword: undefined,
    }
  }
};

export default config;
```

3. **Modifier next.config.js pour l'export statique** :

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
}

module.exports = nextConfig
```

4. **Ajouter des scripts dans package.json** :

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "build:mobile": "next build && npx cap sync",
    "android:open": "npx cap open android",
    "android:run": "npx cap run android"
  }
}
```

5. **Construire l'application** :

```bash
# Construire l'app Next.js en statique
npm run build

# Ajouter la plateforme Android
npx cap add android

# Synchroniser les fichiers
npx cap sync
```

6. **Ouvrir dans Android Studio** :

```bash
npx cap open android
```

7. **Générer l'APK dans Android Studio** :

- Dans Android Studio : **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
- L'APK sera généré dans : `android/app/build/outputs/apk/debug/app-debug.apk`

### Générer un APK signé pour production

1. **Créer un keystore** :

```bash
keytool -genkey -v -keystore cargoexpress-release.keystore -alias cargoexpress -keyalg RSA -keysize 2048 -validity 10000
```

2. **Configurer dans `android/app/build.gradle`** :

```gradle
android {
    ...
    signingConfigs {
        release {
            storeFile file("../../cargoexpress-release.keystore")
            storePassword "votre_mot_de_passe"
            keyAlias "cargoexpress"
            keyPassword "votre_mot_de_passe"
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled false
            proguardFiles getDefaultProguardFile('proguard-android.txt'), 'proguard-rules.pro'
        }
    }
}
```

3. **Générer l'APK release** :

```bash
cd android
./gradlew assembleRelease
```

L'APK sera dans : `android/app/build/outputs/apk/release/app-release.apk`

---

## Option 2 : PWA Direct (Sans APK)

L'application est déjà une PWA et peut être installée directement sans APK :

### Pour Android :

1. Déployez l'application sur Vercel (cliquez sur "Publish" dans v0)
2. Ouvrez l'URL dans Chrome Android
3. Chrome affichera automatiquement "Installer l'application"
4. L'utilisateur peut cliquer pour installer

### Avantages de la PWA :
- Pas besoin de Google Play Store
- Mises à jour automatiques
- Installation instantanée
- Fonctionne sur iOS et Android

---

## Option 3 : Utiliser PWA Builder

PWA Builder peut générer une APK à partir de votre PWA déployée.

1. **Déployer votre application** (via Vercel/Netlify)

2. **Aller sur https://www.pwabuilder.com**

3. **Entrer l'URL de votre application**

4. **Cliquer sur "Build My PWA"**

5. **Sélectionner Android Package** et télécharger l'APK

---

## Option 4 : APK Builder en ligne (Test rapide)

Pour un test rapide sans installation locale :

### Utiliser AppsGeyser (gratuit) :

1. Aller sur https://appsgeyser.com
2. Choisir "Create App"
3. Sélectionner "Website"
4. Entrer l'URL de votre application déployée
5. Personnaliser l'icône et le nom
6. Télécharger l'APK

### Utiliser Jasonette :

1. Aller sur https://jasonette.com
2. Créer une configuration JSON pointant vers votre app
3. Générer l'APK

---

## Recommandation

**Pour un test rapide** : Utilisez la PWA directement (Option 2)
- Déployez sur Vercel
- Installez via Chrome Android

**Pour une vraie application** : Utilisez Capacitor (Option 1)
- Application native complète
- Accès à toutes les fonctionnalités du téléphone
- Publication sur Google Play Store possible

---

## Résolution des problèmes

### Erreur "Android SDK not found"

```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/tools:$ANDROID_HOME/platform-tools
```

### Erreur lors du build

```bash
# Nettoyer le cache
rm -rf android/app/build
cd android && ./gradlew clean
```

### Permissions manquantes

Ajoutez dans `android/app/src/main/AndroidManifest.xml` :

```xml
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
```

---

## Installation de l'APK sur un téléphone

Une fois l'APK généré :

1. Transférez l'APK sur votre téléphone Android
2. Activez "Sources inconnues" dans les paramètres de sécurité
3. Ouvrez le fichier APK et installez

**Ou utilisez ADB** :

```bash
adb install app-debug.apk
```

---

## Taille de l'APK

- **Debug APK** : ~10-20 MB
- **Release APK optimisé** : ~5-10 MB
- **APK via PWA Builder** : ~500 KB - 2 MB

---

## Prochaines étapes

Après avoir généré l'APK :

1. **Tester sur plusieurs appareils Android**
2. **Optimiser les performances**
3. **Ajouter des icônes adaptatives**
4. **Configurer le splash screen**
5. **Préparer pour Google Play Store**

Pour publier sur Google Play Store :
- Créer un compte développeur Google Play (25$ unique)
- Préparer les captures d'écran et descriptions
- Soumettre l'APK pour validation
