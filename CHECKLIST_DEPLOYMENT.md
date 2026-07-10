# ✅ Checklist de Déploiement - CargoExpress

Utilisez cette checklist pour vous assurer que tout est prêt avant le déploiement.

---

## 🎨 Phase 1 : Assets Graphiques

### Icônes d'Application

- [ ] **Icône principale (1024x1024 px)**
  - Format : PNG avec transparence
  - Fichier : `resources/icon.png`
  - Contenu : Logo CargoExpress centré, clair et visible
  - Testé à petite taille (vérifier lisibilité)

- [ ] **Splash Screen (2732x2732 px)**
  - Format : PNG
  - Fichier : `resources/splash.png`
  - Contenu : Logo CargoExpress centré sur fond de couleur (#3b82f6 recommandé)

### Screenshots

- [ ] **Android (minimum 2, recommandé 4-6)**
  - Taille : 1080x2340 px (ratio 9:19.5)
  - Format : PNG ou JPG
  - Captures d'écran :
    1. Écran d'accueil (choix Expéditeur/Livreur)
    2. Formulaire demande de livraison
    3. Carte avec livreurs disponibles
    4. Suivi de livraison en temps réel
    5. Profil livreur avec statistiques
    6. Écran de communication

- [ ] **iOS (minimum 2 par taille, recommandé 4-6)**
  - iPhone 6.5" : 1242x2688 px (iPhone 14 Pro Max)
  - iPhone 5.5" : 1242x2208 px (iPhone 8 Plus)
  - Mêmes captures que Android adaptées

- [ ] **Tablette (optionnel)**
  - iPad 12.9" : 2048x2732 px

### Assets Store

- [ ] **Feature Graphic Android (1024x500 px)**
  - Bannière promotionnelle horizontale
  - Texte : "CargoExpress - Livraison Rapide au Maroc"
  - Images : Triporteur + Smartphone

- [ ] **Vidéo de démonstration (optionnel)**
  - Durée : 15-30 secondes
  - Format : MP4
  - Contenu : Flux complet de l'application

---

## 📝 Phase 2 : Contenu Marketing

### Textes du Store

- [ ] **Titre de l'application**
  - Android : "CargoExpress - Livraison Maroc" (30 caractères max)
  - iOS : "CargoExpress" (30 caractères max)

- [ ] **Description courte (Android, 80 caractères)**
  ```
  Livraison rapide au Maroc avec triporteurs et Honda. Simple et fiable.
  ```

- [ ] **Description complète**
  - Rédigée en français
  - Traduite en arabe et anglais
  - Maximum 4000 caractères
  - Inclut : Fonctionnalités, avantages, types de véhicules, marchandises

- [ ] **Keywords (iOS, 100 caractères)**
  ```
  livraison,maroc,triporteur,honda,transport,colis,fret,coursier
  ```

- [ ] **Catégorie choisie**
  - Recommandé : Productivité / Professionnel / Transport

### Informations Légales

- [ ] **Politique de confidentialité**
  - Fichier : `public/privacy-policy.html` édité
  - URL publique active : `https://votresite.com/privacy-policy.html`
  - Adresse physique au Maroc ajoutée
  - Email de contact ajouté
  - Numéro de téléphone ajouté

- [ ] **Conditions d'utilisation**
  - Rédigées et publiées
  - URL active

- [ ] **Email support actif**
  - support@cargoexpress.ma configuré
  - Boîte de réception surveillée

- [ ] **Numéro de téléphone support**
  - +212 5XX XX XX XX configuré
  - Ligne opérationnelle

---

## 🔧 Phase 3 : Configuration Technique

### Environnement

- [ ] **Node.js installé**
  - Version 18+ vérifiée : `node --version`

- [ ] **Dépendances installées**
  ```bash
  npm install
  ```

- [ ] **Build de production réussi**
  ```bash
  npm run build
  ```

- [ ] **Pas d'erreurs TypeScript**
  ```bash
  npm run lint
  ```

### Configuration Capacitor

- [ ] **capacitor.config.json édité**
  - `appId` : Votre identifiant unique (ex: com.votreentreprise.cargoexpress)
  - `appName` : CargoExpress
  - `webDir` : out

- [ ] **Plateformes ajoutées**
  - Android : `npx cap add android`
  - iOS : `npx cap add ios` (Mac uniquement)

- [ ] **Synchronisation réussie**
  ```bash
  npx cap sync
  ```

### Android Spécifique

- [ ] **Android Studio installé**
  - Version la plus récente
  - SDK Android 34 installé

- [ ] **JDK 17+ installé**
  - Vérifier : `java --version`

- [ ] **Keystore créée**
  - Fichier : `android/app/release.keystore`
  - Mot de passe noté dans un endroit sûr
  - SAUVEGARDE faite (fichier keystore copié ailleurs)

- [ ] **key.properties configuré**
  - Fichier : `android/key.properties`
  - Ajouté au `.gitignore`

- [ ] **AndroidManifest.xml édité**
  - Permissions vérifiées
  - Descriptions en français ajoutées

- [ ] **build.gradle configuré**
  - Version code : 1
  - Version name : "1.0.0"
  - Signing config ajouté

- [ ] **AAB généré avec succès**
  ```bash
  cd android && ./gradlew bundleRelease
  ```
  - Fichier : `android/app/build/outputs/bundle/release/app-release.aab`

### iOS Spécifique (Mac uniquement)

- [ ] **Xcode installé**
  - Version 15+
  - Command Line Tools installés

- [ ] **CocoaPods installé**
  ```bash
  sudo gem install cocoapods
  ```

- [ ] **Compte Apple Developer**
  - Compte créé et payé (99$/an)
  - Team sélectionnée dans Xcode

- [ ] **Bundle Identifier configuré**
  - Ex: com.votreentreprise.cargoexpress
  - Correspond au capacitor.config.json

- [ ] **Signing configuré**
  - Automatically manage signing activé
  - Certificats générés

- [ ] **Info.plist édité**
  - Permissions avec descriptions en français ajoutées

- [ ] **Archive créée avec succès**
  - Product > Archive dans Xcode
  - Pas d'erreurs

---

## 👥 Phase 4 : Comptes Développeur

### Google Play Console

- [ ] **Compte créé**
  - Coût : 25$ (paiement unique)
  - Email de confirmation reçu

- [ ] **Vérification identité complétée**

- [ ] **Application créée**
  - Nom : CargoExpress
  - Langue par défaut : Français

- [ ] **Fiche Store complétée**
  - Description
  - Screenshots
  - Feature graphic
  - Icône
  - Catégorie
  - Classification contenu

- [ ] **Tarification configurée**
  - Gratuite
  - Pays : Maroc (ou mondial)

- [ ] **AAB téléchargé**
  - Production > Nouvelle version
  - Notes de version ajoutées

### Apple App Store Connect

- [ ] **Compte Apple Developer créé**
  - Coût : 99$/an
  - Email de confirmation reçu

- [ ] **Application créée**
  - My Apps > New App
  - Bundle ID correspond

- [ ] **Fiche Store complétée**
  - Description
  - Screenshots toutes tailles
  - Keywords
  - Icône 1024x1024
  - Catégorie

- [ ] **App Privacy complété**
  - Types de données collectées
  - Utilisations déclarées

- [ ] **Compte de test créé**
  - Pour review Apple
  - Credentials fournis

- [ ] **Build uploadé**
  - Archive uploadée depuis Xcode
  - Build traité (attendre 30-60 min)
  - Build sélectionné dans App Store Connect

---

## 🧪 Phase 5 : Tests

### Tests Fonctionnels

- [ ] **Inscription**
  - Compte client créé avec succès
  - Compte livreur créé avec succès
  - Documents uploadés pour livreur

- [ ] **Fonctionnalités Client**
  - Demande de livraison fonctionne
  - Carte affiche les livreurs
  - Prix proposé accepté
  - Suivi en temps réel fonctionne
  - Appel au livreur fonctionne
  - SMS au livreur fonctionne
  - WhatsApp au livreur fonctionne
  - Historique visible

- [ ] **Fonctionnalités Livreur**
  - Mode disponible/indisponible fonctionne
  - Réception des demandes
  - Acceptation de demande fonctionne
  - Démarrage de livraison fonctionne
  - Navigation fonctionne
  - Appel au client fonctionne
  - Complétion de livraison fonctionne
  - Statistiques correctes

### Tests Techniques

- [ ] **Géolocalisation**
  - Permission demandée correctement
  - Position obtenue avec précision
  - Mise à jour en temps réel
  - Fonctionne en arrière-plan (livreur)

- [ ] **Appareil photo**
  - Permission demandée
  - Photos prises avec succès
  - Photos sauvegardées

- [ ] **Galerie photos**
  - Permission demandée
  - Sélection photos fonctionne
  - Upload fonctionne

- [ ] **Communication**
  - Appels téléphoniques lancés
  - SMS envoyés
  - WhatsApp ouvert avec message pré-rempli

- [ ] **Langues**
  - Français complet
  - Arabe complet
  - Anglais complet
  - Changement de langue fluide

- [ ] **Performance**
  - Application démarre en moins de 3 secondes
  - Navigation fluide (60 fps)
  - Pas de freeze ou lag

### Tests Compatibilité

- [ ] **Android**
  - Testé sur Android 8+ (minimum)
  - Testé sur différentes tailles d'écran
  - Pas de crash

- [ ] **iOS**
  - Testé sur iOS 13+ (minimum)
  - Testé sur iPhone différentes tailles
  - Pas de crash

- [ ] **Réseau**
  - Fonctionne en 4G/5G
  - Fonctionne en WiFi
  - Messages d'erreur appropriés hors ligne

---

## 🚀 Phase 6 : Déploiement

### PWA (Test rapide)

- [ ] **Déployé sur Vercel**
  ```bash
  vercel deploy --prod
  ```

- [ ] **URL partagée**
  - Lien court créé
  - QR code généré

- [ ] **Installable sur mobile**
  - iOS : Partager > Sur l'écran d'accueil
  - Android : Menu > Installer l'application

### Android Play Store

- [ ] **Soumis pour validation**
  - Production > Soumettre
  - Email de confirmation reçu

- [ ] **Validation réussie**
  - Délai : 1-3 jours
  - Notification reçue

- [ ] **Application publiée**
  - Visible sur Play Store
  - Lien partageable obtenu

### iOS App Store

- [ ] **Soumis pour validation**
  - Submit for Review cliqué
  - Email de confirmation reçu

- [ ] **Validation réussie**
  - Délai : 24-48h
  - Notification reçue

- [ ] **Application publiée**
  - Visible sur App Store
  - Lien partageable obtenu

---

## 📊 Phase 7 : Post-Lancement

### Monitoring

- [ ] **Google Play Console**
  - Crashs surveillés
  - Notes utilisateurs lues
  - Statistiques vérifiées

- [ ] **App Store Connect**
  - Crashs surveillés
  - Reviews lus
  - Métriques analysées

- [ ] **Vercel Analytics**
  - Trafic vérifié
  - Performance surveillée

### Marketing

- [ ] **Réseaux sociaux**
  - Post de lancement Facebook
  - Post de lancement Instagram
  - Page professionnelle créée

- [ ] **Matériel promotionnel**
  - Flyers imprimés avec QR code
  - Cartes de visite
  - Affiches

- [ ] **Partenariats**
  - Liste de 10 commerces locaux contactés
  - Offre partenaire préparée

### Support

- [ ] **Email support actif**
  - Réponses dans les 24h

- [ ] **WhatsApp Business**
  - Numéro configuré
  - Messages automatiques configurés

- [ ] **FAQ créée**
  - Questions fréquentes documentées
  - Publiée sur site web

---

## 🎯 Métriques de Succès

Définissez vos objectifs :

### Mois 1
- [ ] 50+ téléchargements
- [ ] 10+ livreurs actifs
- [ ] 20+ livraisons complétées
- [ ] Note moyenne 4.0+

### Mois 3
- [ ] 200+ téléchargements
- [ ] 30+ livreurs actifs
- [ ] 100+ livraisons complétées
- [ ] Note moyenne 4.5+

### Mois 6
- [ ] 500+ téléchargements
- [ ] 50+ livreurs actifs
- [ ] 500+ livraisons complétées
- [ ] Note moyenne 4.7+

---

## ✅ Validation Finale

Avant de soumettre, vérifiez :

- [ ] **Tous les assets graphiques sont de haute qualité**
- [ ] **Aucune faute d'orthographe dans les descriptions**
- [ ] **Tous les liens fonctionnent (privacy policy, etc.)**
- [ ] **Application testée par 3+ personnes externes**
- [ ] **Pas de crash lors des tests**
- [ ] **Keystore Android sauvegardée en lieu sûr**
- [ ] **Comptes développeur payés et actifs**
- [ ] **Email et téléphone support opérationnels**
- [ ] **Plan de promotion prêt**

---

**🎉 Félicitations ! Vous êtes prêt à lancer CargoExpress !**

*Cette checklist est un guide. Adaptez-la selon vos besoins spécifiques.*
