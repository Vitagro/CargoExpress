#!/bin/bash

echo "🚀 Construction de l'application Android CargoExpress"
echo "=================================================="
echo ""

# Couleurs pour le terminal
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Vérifier Node.js
echo -e "${BLUE}Vérification de Node.js...${NC}"
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js n'est pas installé${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Node.js installé: $(node --version)${NC}"

# Vérifier Java
echo -e "${BLUE}Vérification de Java...${NC}"
if ! command -v java &> /dev/null; then
    echo -e "${RED}❌ Java n'est pas installé${NC}"
    echo "Téléchargez Java 17: https://adoptium.net/"
    exit 1
fi
echo -e "${GREEN}✓ Java installé: $(java -version 2>&1 | head -n 1)${NC}"

# Vérifier Android SDK
echo -e "${BLUE}Vérification d'Android SDK...${NC}"
if [ -z "$ANDROID_HOME" ]; then
    echo -e "${RED}❌ ANDROID_HOME n'est pas défini${NC}"
    echo "Installez Android Studio et configurez ANDROID_HOME"
    exit 1
fi
echo -e "${GREEN}✓ Android SDK: $ANDROID_HOME${NC}"

echo ""
echo "=================================================="
echo "Étape 1: Installation des dépendances"
echo "=================================================="
npm install

echo ""
echo "=================================================="
echo "Étape 2: Build Next.js"
echo "=================================================="
npm run build

echo ""
echo "=================================================="
echo "Étape 3: Synchronisation Capacitor"
echo "=================================================="
npx cap sync android

echo ""
echo "=================================================="
echo "Étape 4: Construction de l'APK"
echo "=================================================="

# Demander quel type de build
echo "Quel type de build voulez-vous?"
echo "1) Debug APK (rapide, pour test)"
echo "2) Release APK (optimisé, signé)"
read -p "Choix (1 ou 2): " choice

cd android

if [ "$choice" = "1" ]; then
    echo -e "${BLUE}Construction de l'APK debug...${NC}"
    ./gradlew assembleDebug
    
    if [ $? -eq 0 ]; then
        echo ""
        echo -e "${GREEN}✅ APK Debug créé avec succès!${NC}"
        echo ""
        echo "📱 Fichier: android/app/build/outputs/apk/debug/app-debug.apk"
        echo ""
        echo "Pour installer sur un téléphone connecté:"
        echo "  adb install app/build/outputs/apk/debug/app-debug.apk"
    else
        echo -e "${RED}❌ Échec de la construction${NC}"
        exit 1
    fi
    
elif [ "$choice" = "2" ]; then
    echo -e "${BLUE}Construction de l'APK release...${NC}"
    
    # Vérifier si keystore existe
    if [ ! -f "keystore.properties" ]; then
        echo -e "${RED}❌ Fichier keystore.properties non trouvé${NC}"
        echo ""
        echo "Créez d'abord une clé de signature:"
        echo "  cd android/app"
        echo "  keytool -genkey -v -keystore cargoexpress-release-key.jks \\"
        echo "    -keyalg RSA -keysize 2048 -validity 10000 \\"
        echo "    -alias cargoexpress-key"
        echo ""
        echo "Puis créez android/keystore.properties avec:"
        echo "  storePassword=VOTRE_MOT_DE_PASSE"
        echo "  keyPassword=VOTRE_MOT_DE_PASSE"
        echo "  keyAlias=cargoexpress-key"
        echo "  storeFile=cargoexpress-release-key.jks"
        exit 1
    fi
    
    ./gradlew assembleRelease
    
    if [ $? -eq 0 ]; then
        echo ""
        echo -e "${GREEN}✅ APK Release créé avec succès!${NC}"
        echo ""
        echo "📱 Fichier: android/app/build/outputs/apk/release/app-release.apk"
        echo ""
        echo "Pour installer sur un téléphone:"
        echo "  adb install app/build/outputs/apk/release/app-release.apk"
        echo ""
        echo "Pour publier sur Google Play:"
        echo "  1. Créez un App Bundle: ./gradlew bundleRelease"
        echo "  2. Fichier: app/build/outputs/bundle/release/app-release.aab"
        echo "  3. Uploadez sur Google Play Console"
    else
        echo -e "${RED}❌ Échec de la construction${NC}"
        exit 1
    fi
else
    echo -e "${RED}Choix invalide${NC}"
    exit 1
fi

cd ..

echo ""
echo "=================================================="
echo -e "${GREEN}🎉 Construction terminée!${NC}"
echo "=================================================="
