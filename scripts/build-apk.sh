#!/bin/bash

# Script automatique pour générer l'APK CargoExpress
# Usage: bash scripts/build-apk.sh

echo "🚀 CargoExpress - Générateur d'APK Automatique"
echo "=============================================="
echo ""

# Vérifier Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js n'est pas installé"
    echo "   Téléchargez-le sur: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"

# Vérifier npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm n'est pas installé"
    exit 1
fi

echo "✅ npm version: $(npm -v)"
echo ""

# Installer les dépendances si nécessaire
if [ ! -d "node_modules" ]; then
    echo "📦 Installation des dépendances..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ Erreur lors de l'installation des dépendances"
        exit 1
    fi
    echo "✅ Dépendances installées"
fi

# Installer Capacitor si nécessaire
echo ""
echo "📱 Installation de Capacitor..."
npm install @capacitor/core @capacitor/cli @capacitor/android --save

# Vérifier si next.config.mjs est configuré pour export
echo ""
echo "🔧 Configuration de Next.js pour mobile..."

# Backup du fichier original
cp next.config.mjs next.config.mjs.backup

# Modifier next.config.mjs pour ajouter output: 'export'
cat > next.config.mjs << 'EOF'
/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  output: 'export',
  trailingSlash: true,
}

export default nextConfig
EOF

echo "✅ Configuration mise à jour"

# Build l'application
echo ""
echo "🔨 Build de l'application Next.js..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Erreur lors du build"
    # Restaurer le fichier original
    mv next.config.mjs.backup next.config.mjs
    exit 1
fi

echo "✅ Build terminé"

# Initialiser Capacitor si nécessaire
if [ ! -f "capacitor.config.ts" ]; then
    echo ""
    echo "⚙️ Initialisation de Capacitor..."
    npx cap init CargoExpress com.cargoexpress.app --web-dir=out
    echo "✅ Capacitor initialisé"
fi

# Ajouter la plateforme Android si nécessaire
if [ ! -d "android" ]; then
    echo ""
    echo "📱 Ajout de la plateforme Android..."
    npx cap add android
    echo "✅ Plateforme Android ajoutée"
fi

# Synchroniser les fichiers
echo ""
echo "🔄 Synchronisation avec Android..."
npx cap sync

if [ $? -ne 0 ]; then
    echo "❌ Erreur lors de la synchronisation"
    exit 1
fi

echo "✅ Synchronisation terminée"

# Restaurer le fichier original
mv next.config.mjs.backup next.config.mjs

echo ""
echo "=============================================="
echo "✅ PRÉPARATION TERMINÉE !"
echo "=============================================="
echo ""
echo "📍 PROCHAINES ÉTAPES :"
echo ""
echo "1. Ouvrir Android Studio :"
echo "   npm run android:open"
echo ""
echo "2. Dans Android Studio :"
echo "   - Attendez que Gradle Sync se termine"
echo "   - Menu: Build > Build Bundle(s) / APK(s) > Build APK(s)"
echo "   - Attendez la compilation (2-5 minutes)"
echo ""
echo "3. L'APK sera dans :"
echo "   android/app/build/outputs/apk/debug/app-debug.apk"
echo ""
echo "4. Transférez l'APK sur votre téléphone et installez-la !"
echo ""
echo "📖 Pour plus d'aide, consultez: GUIDE_APK_DETAILLE.md"
echo ""
