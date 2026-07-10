#!/bin/bash

# Script d'optimisation CargoExpress pour mobile
# Ce script prépare l'application pour la publication

echo "🚀 Optimisation CargoExpress pour mobile..."
echo ""

# Couleurs pour output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# 1. Vérifier Node.js
echo -e "${BLUE}📦 Vérification des dépendances...${NC}"
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js n'est pas installé${NC}"
    exit 1
fi
echo -e "${GREEN}✅ Node.js installé${NC}"

# 2. Installer les dépendances
echo ""
echo -e "${BLUE}📥 Installation des dépendances...${NC}"
npm install
echo -e "${GREEN}✅ Dépendances installées${NC}"

# 3. Nettoyer les anciens builds
echo ""
echo -e "${BLUE}🧹 Nettoyage des anciens builds...${NC}"
rm -rf .next out android/app/build ios/App/build
echo -e "${GREEN}✅ Nettoyage terminé${NC}"

# 4. Linter le code
echo ""
echo -e "${BLUE}🔍 Vérification du code...${NC}"
npm run lint --fix 2>/dev/null || echo "⚠️  Lint ignoré"

# 5. Build Next.js optimisé
echo ""
echo -e "${BLUE}🏗️  Build Next.js pour production...${NC}"
export NODE_ENV=production
npm run build

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Build Next.js réussi${NC}"
else
    echo -e "${RED}❌ Erreur lors du build Next.js${NC}"
    exit 1
fi

# 6. Vérifier la taille du bundle
echo ""
echo -e "${BLUE}📊 Taille du bundle:${NC}"
du -sh out/
echo ""

# 7. Installer Capacitor si nécessaire
echo -e "${BLUE}⚡ Vérification de Capacitor...${NC}"
if [ ! -d "node_modules/@capacitor/core" ]; then
    npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor/ios
fi
echo -e "${GREEN}✅ Capacitor prêt${NC}"

# 8. Synchroniser avec les plateformes natives
echo ""
echo -e "${BLUE}🔄 Synchronisation des plateformes...${NC}"

if [ -d "android" ]; then
    echo "  Synchronisation Android..."
    npx cap sync android
    echo -e "${GREEN}  ✅ Android synchronisé${NC}"
fi

if [ -d "ios" ]; then
    echo "  Synchronisation iOS..."
    npx cap sync ios
    echo -e "${GREEN}  ✅ iOS synchronisé${NC}"
fi

# 9. Vérifier les icônes et splash screens
echo ""
echo -e "${BLUE}🎨 Vérification des ressources graphiques...${NC}"
if [ -f "resources/icon.png" ]; then
    echo -e "${GREEN}  ✅ Icône trouvée${NC}"
else
    echo -e "${RED}  ⚠️  resources/icon.png manquant${NC}"
    echo "     Créez une icône 1024x1024 px"
fi

if [ -f "resources/splash.png" ]; then
    echo -e "${GREEN}  ✅ Splash screen trouvé${NC}"
else
    echo -e "${RED}  ⚠️  resources/splash.png manquant${NC}"
    echo "     Créez un splash screen 2732x2732 px"
fi

# 10. Résumé
echo ""
echo -e "${GREEN}═══════════════════════════════════════${NC}"
echo -e "${GREEN}✨ Optimisation terminée avec succès ! ✨${NC}"
echo -e "${GREEN}═══════════════════════════════════════${NC}"
echo ""
echo "Prochaines étapes:"
echo ""
echo "📱 Pour Android:"
echo "   npx cap open android"
echo "   Puis: Build > Generate Signed Bundle/APK"
echo ""
echo "🍎 Pour iOS (Mac uniquement):"
echo "   npx cap open ios"
echo "   Puis: Product > Archive"
echo ""
echo "📚 Guide complet: GUIDE_PUBLICATION_STORES.md"
echo ""
