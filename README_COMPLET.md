# CargoExpress - Application Complète de Livraison au Maroc

## 🚀 Nouvelles Fonctionnalités Implémentées

### ✅ 1. Sélection du Type de Livraison

**Livraison Directe:**
- Un seul point de collecte → Un seul point de livraison
- Idéal pour les envois simples
- Interface épurée avec un seul destinataire

**Distribution Multiple:**
- Un point de collecte → Plusieurs destinations
- Parfait pour les tournées de livraison
- Formulaire dynamique pour ajouter autant de destinations que nécessaire
- Chaque destination a son propre destinataire et numéro de téléphone

**Comment l'utiliser:**
1. Ouvrir l'onglet "Expéditeur"
2. Voir les deux options en haut du formulaire
3. Cliquer sur "Livraison directe" ou "Distribution"
4. Le formulaire s'adapte automatiquement au type choisi

---

### ✅ 2. Tarification Automatique Intelligente

**Calcul en Temps Réel:**
Le prix se calcule automatiquement dès que vous remplissez:
- Distance (basée sur les adresses)
- Poids de la marchandise (kg)
- Volume (m³)
- Type de véhicule (Triporteur ou Honda)
- Manutention nécessaire (nombre de personnes)
- Nombre de destinations (pour distribution)
- Mode express (majoration de 30%)

**Prix Minimum Garanti:**
- **30 DH** minimum pour Triporteur
- **50 DH** minimum pour Honda

**Détail du Prix Affiché:**
- Prix de base (distance × tarif/km)
- Supplément poids
- Supplément volume
- Supplément manutention
- Supplément multi-destinations
- Supplément express
- **Prix final en DH** (Dirham Marocain)

**Modification Possible:**
- Le client peut accepter le prix calculé
- Ou proposer son propre prix personnalisé
- Le prix s'affiche avant validation

---

### ✅ 3. Paiement Par Carte Bancaire

**Modes de Paiement:**
1. **Espèces** - Paiement au livreur à la livraison
2. **Carte Bancaire** - Paiement sécurisé via l'application

**Fonctionnalités Carte:**
- Formulaire de carte complet (numéro, nom, date d'expiration, CVV)
- Validation automatique des champs
- Mode test intégré (aucune vraie transaction)
- Interface sécurisée avec icônes et indicateurs visuels
- Montant total affiché clairement

**Sécurité:**
- Simulation de paiement (mode test)
- Prêt pour intégration avec CMI, Maroc Telecommerce, ou autres passerelles marocaines
- Données de carte formatées automatiquement

---

### ✅ 4. Documents Légaux Complets

**Conditions Générales d'Utilisation (CGU):**
- Nature de la plateforme (mise en relation, PAS transporteur)
- Responsabilités clairement définies:
  - CargoExpress: plateforme technologique uniquement
  - Livreurs: professionnels indépendants responsables du transport
  - Expéditeurs: description exacte des marchandises
- Limitation de responsabilité en cas de:
  - Perte ou vol de marchandises
  - Retards de livraison
  - Accidents durant le transport
- Marchandises interdites listées
- Tarification et modes de paiement
- Politique d'annulation et remboursement
- Assurance (livreurs doivent avoir leur propre assurance)
- Droit applicable: Loi marocaine

**Politique de Confidentialité:**
- Conforme à la **loi marocaine 09-08** sur la protection des données
- Données collectées (identité, localisation, transactions, techniques)
- Finalités du traitement (service, sécurité, amélioration)
- Base légale (contrat, obligations légales, consentement)
- Partage des données (uniquement nécessaire, JAMAIS de vente)
- Mesures de sécurité (cryptage SSL/TLS, sauvegardes, accès restreint)
- Durée de conservation (3-10 ans selon le type)
- Droits des utilisateurs (accès, rectification, effacement, opposition)
- Contact CNDP (Commission Nationale de contrôle)

**Accès aux Documents:**
- Liens dans le footer de l'application
- `/cgu.html` - Conditions Générales
- `/politique-confidentialite.html` - Politique de Confidentialité
- Toujours accessibles, même sans connexion

---

### ✅ 5. Données Marocaines

**Noms de Livreurs de Démo:**
- Mohammed El Amrani
- Fatima Zahra Bennani
- Youssef Idrissi
- Khadija Alaoui

**Format des Téléphones:**
- +212 6 XX XX XX XX (format marocain)

**Plaques d'Immatriculation:**
- Format: A-12345-20 (format marocain)

**Permis de Conduire:**
- Préfixe: MA (Maroc)

**Coordonnées GPS:**
- Centrées sur Casablanca (33.5731°N, 7.5898°W)

**Devise:**
- **DH** (Dirham) dans toute l'application

---

## 📱 Application Android Installable

### Prérequis
- Node.js 18+
- npm ou yarn
- Android Studio (pour émulateur ou signature APK)
- JDK 17

### Construction APK Android

**Méthode Rapide (Script Automatique):**
```bash
# Donner les permissions d'exécution
chmod +x scripts/build-android.sh

# Construire l'APK
./scripts/build-android.sh
```

**Méthode Manuelle:**
```bash
# 1. Installer les dépendances
npm install

# 2. Construire Next.js
npm run build

# 3. Ajouter la plateforme Android
npm run android:add

# 4. Synchroniser avec Capacitor
npm run android:sync

# 5. Ouvrir dans Android Studio
npm run android:open

# 6. Dans Android Studio:
# Build > Build Bundle(s) / APK(s) > Build APK(s)
```

**Fichier APK Généré:**
```
android/app/build/outputs/apk/release/app-release.apk
```

### Installation sur Téléphone

**Via USB:**
```bash
adb install android/app/build/outputs/apk/release/app-release.apk
```

**Via Partage:**
1. Copier l'APK sur téléphone
2. Ouvrir le fichier
3. Autoriser l'installation depuis sources inconnues
4. Installer

---

## 🛠️ Guide d'Installation Complet

### Installation Locale (Développement)

```bash
# 1. Cloner le projet
git clone <votre-repo>
cd cargoexpress

# 2. Installer les dépendances
npm install

# 3. Lancer en développement
npm run dev

# 4. Ouvrir http://localhost:3000
```

### Déploiement Production (Vercel)

```bash
# 1. Installer Vercel CLI
npm i -g vercel

# 2. Se connecter
vercel login

# 3. Déployer
vercel --prod

# URL générée automatiquement
```

---

## 📋 Checklist avant Publication

### Documentation Légale
- [ ] Modifier les CGU avec informations de votre société
- [ ] Ajouter adresse réelle au Maroc
- [ ] Ajouter email et téléphone de contact
- [ ] Vérifier conformité avec loi marocaine 09-08
- [ ] Consulter un avocat si nécessaire

### Paiement
- [ ] Remplacer mode test par vraie passerelle (CMI, Maroc Telecommerce)
- [ ] Obtenir clés API de paiement
- [ ] Tester transactions réelles
- [ ] Configurer webhooks de paiement

### Application Android
- [ ] Créer compte Google Play Developer
- [ ] Générer clé de signature (keystore)
- [ ] Créer icônes et screenshots
- [ ] Remplir description de l'app
- [ ] Définir politique de confidentialité publique
- [ ] Soumettre pour review

### Fonctionnalités
- [ ] Tester livraison directe
- [ ] Tester distribution multiple
- [ ] Tester calcul des prix
- [ ] Tester paiement espèces et carte
- [ ] Vérifier traductions (FR/AR/EN)
- [ ] Tester sur iOS et Android

---

## 🎨 Structure des Fichiers

```
cargoexpress/
├── app/
│   ├── page.tsx              # Page principale
│   ├── layout.tsx            # Layout racine
│   └── globals.css           # Styles globaux
├── components/
│   ├── client-view.tsx       # Interface expéditeur (✅ Destinations multiples)
│   ├── driver-view.tsx       # Interface livreur
│   ├── payment-method.tsx    # ✅ NOUVEAU: Sélection paiement
│   ├── price-display.tsx     # ✅ NOUVEAU: Affichage prix détaillé
│   ├── multi-destination-form.tsx  # ✅ NOUVEAU: Formulaire destinations
│   ├── app-footer.tsx        # ✅ NOUVEAU: Footer avec liens légaux
│   └── ui/                   # Composants shadcn
├── lib/
│   ├── pricing.ts            # ✅ NOUVEAU: Système de tarification
│   ├── types.ts              # Types TypeScript (✅ DeliveryType ajouté)
│   ├── storage.ts            # LocalStorage (✅ Données marocaines)
│   ├── language-context.tsx  # Traductions (✅ Paiement + Légal ajoutés)
│   └── communication.ts      # Appels/SMS/WhatsApp
├── public/
│   ├── cgu.html              # ✅ NOUVEAU: Conditions Générales
│   └── politique-confidentialite.html  # ✅ NOUVEAU: Protection données
├── scripts/
│   ├── build-android.sh      # ✅ NOUVEAU: Build APK automatique
│   └── optimize-for-mobile.sh
├── capacitor.config.json     # Config Android/iOS
├── GUIDE_BUILD_ANDROID.md    # ✅ NOUVEAU: Guide construction APK
└── README_COMPLET.md         # ✅ NOUVEAU: Ce fichier
```

---

## 🔧 Résolution de Problèmes

### "Option de destination n'apparaît pas"
**Solution:** Les traductions sont bien en place. Vérifiez que:
- Vous êtes sur l'onglet "Expéditeur" (pas "Livreur")
- La page est bien rechargée (Ctrl+F5)
- Le fichier `language-context.tsx` contient bien les clés de traduction

### "Prix ne se calcule pas automatiquement"
**Solution:**
- Remplissez d'abord le point de collecte
- Puis la/les destination(s)
- Le prix se met à jour dès que distance est connue

### "APK ne s'installe pas"
**Solution:**
- Activez "Sources inconnues" dans paramètres Android
- Vérifiez signature de l'APK
- Essayez mode debug d'abord

### "Paiement ne fonctionne pas"
**Solution:**
- En mode test, tous les numéros fonctionnent
- Pour production, intégrez vraie passerelle (CMI, etc.)
- Contactez votre banque pour compte marchand

---

## 📞 Support

**Email:** support@cargoexpress.ma  
**Documentation:** Voir guides dans `/GUIDE_*.md`  
**Issues:** Créer une issue GitHub  

---

## 🎯 Prochaines Étapes

1. **Tester l'application complètement**
2. **Personnaliser les documents légaux** avec vos infos
3. **Intégrer une vraie passerelle de paiement**
4. **Créer les icônes et assets graphiques**
5. **Construire l'APK Android signé**
6. **Publier sur Google Play Store**
7. **Construire la version iOS** (si besoin)
8. **Lancer le marketing** 🚀

---

**CargoExpress - Votre plateforme de livraison au Maroc est prête! 🇲🇦**
