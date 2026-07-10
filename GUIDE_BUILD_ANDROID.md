# 📱 Guide Complet : Créer une Application Android Installable

## 🎯 Objectif
Créer un fichier APK installable sur Android à partir de votre application CargoExpress Next.js.

---

## 📋 Prérequis

### 1. Installer les outils nécessaires

```bash
# Java JDK 17 (requis)
# Windows: Télécharger depuis https://adoptium.net/
# Mac: 
brew install openjdk@17

# Android Studio
# Télécharger depuis: https://developer.android.com/studio
# Installer et configurer Android SDK (API 34)

# Node.js et npm (déjà installé normalement)
node --version  # v18+
npm --version
```

### 2. Configurer les variables d'environnement

**Windows:**
```bash
setx JAVA_HOME "C:\Program Files\Eclipse Adoptium\jdk-17.0.8.1-hotspot"
setx ANDROID_HOME "C:\Users\VotreNom\AppData\Local\Android\Sdk"
setx PATH "%PATH%;%ANDROID_HOME%\platform-tools;%ANDROID_HOME%\tools"
```

**Mac/Linux:**
```bash
# Ajouter dans ~/.zshrc ou ~/.bashrc
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/tools
export JAVA_HOME=/Library/Java/JavaVirtualMachines/temurin-17.jdk/Contents/Home
```

---

## 🚀 Étape 1 : Préparer l'application Next.js

### 1.1 Installer Capacitor

```bash
npm install @capacitor/core @capacitor/cli
npm install @capacitor/android
```

### 1.2 Initialiser Capacitor

```bash
npx cap init
# App name: CargoExpress
# Package ID: com.cargoexpress.app (ou votre domaine)
```

### 1.3 Build de production Next.js

```bash
npm run build
```

### 1.4 Ajouter la plateforme Android

```bash
npx cap add android
```

### 1.5 Synchroniser les fichiers

```bash
npx cap sync android
```

---

## 🎨 Étape 2 : Personnaliser l'application Android

### 2.1 Icônes de l'application

**Créer les icônes (recommandé: 1024x1024 PNG)**

Placez votre icône dans `/resources/icon.png` puis :

```bash
# Générer automatiquement toutes les tailles
npx capacitor-assets generate --android
```

Ou manuellement dans `android/app/src/main/res/`:
- `mipmap-mdpi/ic_launcher.png` (48x48)
- `mipmap-hdpi/ic_launcher.png` (72x72)
- `mipmap-xhdpi/ic_launcher.png` (96x96)
- `mipmap-xxhdpi/ic_launcher.png` (144x144)
- `mipmap-xxxhdpi/ic_launcher.png` (192x192)

### 2.2 Splash Screen

Créez `/resources/splash.png` (2732x2732 PNG) :

```bash
npx capacitor-assets generate --android
```

### 2.3 Modifier les informations de l'app

**Fichier: `android/app/src/main/res/values/strings.xml`**

```xml
<resources>
    <string name="app_name">CargoExpress</string>
    <string name="title_activity_main">CargoExpress - Livraison Maroc</string>
    <string name="package_name">com.cargoexpress.app</string>
    <string name="custom_url_scheme">cargoexpress</string>
</resources>
```

### 2.4 Configurer les permissions

**Fichier: `android/app/src/main/AndroidManifest.xml`**

```xml
<manifest xmlns:android="http://schemas.android.com/apk/res/android">
    <!-- Permissions -->
    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
    <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
    <uses-permission android:name="android.permission.CAMERA" />
    <uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
    <uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />
    <uses-permission android:name="android.permission.CALL_PHONE" />
    
    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/AppTheme"
        android:usesCleartextTraffic="true">
        
        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:launchMode="singleTask"
            android:theme="@style/AppTheme.NoActionBarLaunch"
            android:configChanges="orientation|keyboardHidden|keyboard|screenSize|locale|smallestScreenSize|screenLayout|uiMode"
            android:screenOrientation="portrait">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>
```

---

## 🔧 Étape 3 : Construire l'APK

### Option A : APK de développement (Debug)

**Simple et rapide - pour test uniquement**

```bash
# 1. Ouvrir Android Studio
npx cap open android

# 2. Dans Android Studio:
# Build > Build Bundle(s) / APK(s) > Build APK(s)

# Ou en ligne de commande:
cd android
./gradlew assembleDebug

# APK généré dans:
# android/app/build/outputs/apk/debug/app-debug.apk
```

**Installer sur téléphone:**
```bash
adb install android/app/build/outputs/apk/debug/app-debug.apk
```

### Option B : APK de production (Release)

**Pour distribution publique - signé et optimisé**

#### 3.1 Créer une clé de signature

```bash
cd android/app

# Générer keystore
keytool -genkey -v -keystore cargoexpress-release-key.jks \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -alias cargoexpress-key

# Remplir les informations:
# - Mot de passe: [VOTRE_MOT_DE_PASSE_FORT]
# - Nom: CargoExpress
# - Organisation: Votre Entreprise
# - Ville: Casablanca
# - Pays: MA
```

⚠️ **IMPORTANT**: Sauvegardez le fichier `.jks` et le mot de passe en lieu sûr !

#### 3.2 Configurer Gradle pour la signature

**Fichier: `android/app/build.gradle`**

Ajouter avant `android {` :

```gradle
def keystoreProperties = new Properties()
def keystorePropertiesFile = rootProject.file('keystore.properties')
if (keystorePropertiesFile.exists()) {
    keystoreProperties.load(new FileInputStream(keystorePropertiesFile))
}
```

Dans la section `android` :

```gradle
android {
    ...
    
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

#### 3.3 Créer keystore.properties

**Fichier: `android/keystore.properties`**

```properties
storePassword=VOTRE_MOT_DE_PASSE
keyPassword=VOTRE_MOT_DE_PASSE
keyAlias=cargoexpress-key
storeFile=cargoexpress-release-key.jks
```

⚠️ **Ne jamais commiter ce fichier sur Git !**

Ajoutez dans `.gitignore` :
```
android/keystore.properties
android/app/*.jks
```

#### 3.4 Builder l'APK release

```bash
cd android
./gradlew assembleRelease

# APK optimisé généré:
# android/app/build/outputs/apk/release/app-release.apk
```

#### 3.5 Vérifier la signature

```bash
jarsigner -verify -verbose -certs android/app/build/outputs/apk/release/app-release.apk
```

---

## 📦 Étape 4 : Optimiser l'APK

### 4.1 App Bundle (AAB) - Recommandé pour Google Play

```bash
cd android
./gradlew bundleRelease

# AAB généré:
# android/app/build/outputs/bundle/release/app-release.aab
```

**Avantages AAB vs APK:**
- ✅ Taille réduite (jusqu'à 35% plus petit)
- ✅ Google Play génère APK optimisés par appareil
- ✅ Format requis pour publication Google Play

### 4.2 Réduire la taille

**Dans `android/app/build.gradle`:**

```gradle
android {
    ...
    buildTypes {
        release {
            minifyEnabled true
            shrinkResources true
            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt')
        }
    }
    
    splits {
        abi {
            enable true
            reset()
            include 'armeabi-v7a', 'arm64-v8a', 'x86', 'x86_64'
            universalApk true
        }
    }
}
```

---

## 📤 Étape 5 : Distribuer l'application

### Option 1 : Installation directe (APK)

**Partager via:**
- Email
- WhatsApp
- Drive / Dropbox
- Site web

**Installation utilisateur:**
1. Télécharger l'APK sur téléphone
2. Paramètres > Sécurité > Autoriser sources inconnues
3. Ouvrir le fichier APK
4. Installer

### Option 2 : Google Play Store

**Prérequis:**
- Compte développeur Google Play (25$ unique)
- App Bundle (AAB) signé
- Icônes et captures d'écran
- Description de l'app
- Politique de confidentialité

**Étapes:**
1. **Console Google Play**: https://play.google.com/console
2. **Créer une application**
3. **Uploader AAB**: Production > Créer une version
4. **Remplir fiche**:
   - Titre: CargoExpress
   - Description courte et longue
   - Captures d'écran (min 2, recommandé 8)
   - Icône 512x512
   - Bannière 1024x500
5. **Classification du contenu**
6. **Prix et distribution**: Gratuit, Maroc
7. **Soumettre pour validation** (1-7 jours)

### Option 3 : Beta Testing

**Test fermé avant publication:**

```bash
# Google Play Console > Tests
# Ajouter testeurs par email
# Distribuer via lien privé
```

---

## 🐛 Dépannage

### Problème 1 : Gradle build failed

```bash
# Nettoyer le cache
cd android
./gradlew clean

# Rebuild
./gradlew assembleDebug
```

### Problème 2 : JAVA_HOME not set

```bash
# Vérifier Java
java -version

# Mac
export JAVA_HOME=$(/usr/libexec/java_home -v 17)

# Windows
set JAVA_HOME=C:\Program Files\Eclipse Adoptium\jdk-17
```

### Problème 3 : SDK not found

```bash
# Android Studio > Tools > SDK Manager
# Installer Android SDK Platform 34 et Build Tools
```

### Problème 4 : App crash au démarrage

**Vérifier les logs:**
```bash
adb logcat | grep CargoExpress
```

**Solutions communes:**
- Vérifier permissions AndroidManifest.xml
- Rebuild après modification: `npx cap sync android`
- Nettoyer: `cd android && ./gradlew clean`

---

## ✅ Checklist finale

- [ ] JDK 17 installé
- [ ] Android Studio configuré
- [ ] Variables d'environnement définies
- [ ] Capacitor initialisé
- [ ] `npm run build` exécuté
- [ ] Icônes et splash screen créés
- [ ] Permissions configurées dans AndroidManifest.xml
- [ ] Keystore créé (pour release)
- [ ] APK/AAB généré avec succès
- [ ] APK testé sur appareil réel
- [ ] Fiche Google Play complétée (si publication)

---

## 📱 Résultat

Vous avez maintenant :
- ✅ Un fichier APK installable
- ✅ Une application Android native
- ✅ Accès aux fonctionnalités natives (GPS, Caméra, Appels)
- ✅ Performance optimale
- ✅ Prêt pour Google Play Store

**Taille approximative:**
- Debug APK: ~50-80 MB
- Release APK: ~30-50 MB
- AAB: ~20-35 MB

---

## 🔄 Mises à jour

Pour publier une nouvelle version:

```bash
# 1. Modifier le code
# 2. Incrémenter version dans android/app/build.gradle
android {
    defaultConfig {
        versionCode 2
        versionName "1.1.0"
    }
}

# 3. Rebuild
npm run build
npx cap sync android
cd android && ./gradlew assembleRelease

# 4. Uploader sur Play Store
```

---

## 📞 Support

**Problèmes techniques:**
- Documentation Capacitor: https://capacitorjs.com/docs/android
- Stack Overflow: [capacitor] [android]
- Discord Capacitor: https://discord.gg/UPYYRhtyzp

**Google Play Store:**
- Console: https://support.google.com/googleplay/android-developer
- Politiques: https://play.google.com/about/developer-content-policy/

---

Votre application CargoExpress est maintenant prête à être distribuée sur Android ! 🎉
