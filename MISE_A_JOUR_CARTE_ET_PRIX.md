# Mise à jour - Carte et Prix Minimums

## ✅ Modifications effectuées

### 1. Prix minimums mis à jour

**Anciens prix:**
- Triporteur: 30 DH minimum
- Honda: 50 DH minimum

**Nouveaux prix:**
- **Triporteur: 70 DH minimum**
- **Honda: 150 DH minimum**

📁 Fichier modifié: `/lib/pricing.ts`

---

### 2. Nouvelle carte améliorée avec Google Maps et Waze

#### Améliorations apportées:

**Interface améliorée:**
- Design moderne et épuré
- Interface claire et intuitive
- Meilleure organisation visuelle
- Lieux populaires de Casablanca prédéfinis

**Intégration navigation:**
- ✅ **Bouton Google Maps** - Ouvre la position dans Google Maps
- ✅ **Bouton Waze** - Ouvre la position dans Waze
- Permet d'utiliser les vraies applications de navigation

**Fonctionnalités:**
- Géolocalisation automatique au chargement
- Bouton "Utiliser ma position actuelle"
- Liste de lieux populaires à Casablanca:
  - Centre-ville Casa
  - Ain Diab
  - Derb Sultan
  - Maarif
  - Sidi Maarouf
  - Hay Hassani
  - Bouskoura
  - Casa Port
- Recherche d'adresses
- Saisie manuelle d'adresse
- Affichage des coordonnées GPS

**Coordonnées de départ:**
- Latitude: 33.5731
- Longitude: -7.5898
- (Centre de Casablanca)

📁 Nouveau fichier: `/components/map-picker-enhanced.tsx`
📁 Fichier modifié: `/components/client-view.tsx` (import mis à jour)

---

## 🎯 Comment ça fonctionne

### Pour l'utilisateur (Client):

1. **Demander une livraison**
   - Cliquer sur le champ "Point de collecte"
   - Cliquer sur l'icône carte (📍)
   - La nouvelle interface s'ouvre

2. **Sélectionner une adresse - 3 options:**

   **Option A: Position actuelle**
   - Cliquer sur "Utiliser ma position actuelle"
   - La géolocalisation GPS détecte votre position

   **Option B: Ouvrir dans une app de navigation**
   - Cliquer sur le bouton "Google Maps"
   - OU cliquer sur le bouton "Waze"
   - L'application s'ouvre avec la position
   - Sélectionner/copier l'adresse depuis l'app
   - Revenir à CargoExpress et confirmer

   **Option C: Lieu populaire**
   - Faire défiler la liste "Lieux populaires à Casablanca"
   - Cliquer sur un lieu prédéfini
   - Confirmer

   **Option D: Saisie manuelle**
   - Taper une adresse dans le champ
   - Exemple: "Rue Mohammed V, Casablanca"
   - Confirmer

3. **Calcul automatique du prix**
   - Le système calcule selon:
     - Distance
     - Poids
     - Volume
     - Type de véhicule
     - Manutention
     - Nombre de destinations
   - **Prix minimum appliqué automatiquement:**
     - 70 DH pour triporteur
     - 150 DH pour Honda

---

## 📱 Intégration Google Maps et Waze

### Comment ça marche:

**Google Maps:**
```javascript
https://www.google.com/maps/search/?api=1&query=33.5731,-7.5898
```
- Ouvre Google Maps (app ou web)
- Affiche la position exacte
- Permet de voir l'itinéraire
- Navigation GPS disponible

**Waze:**
```javascript
https://waze.com/ul?ll=33.5731,-7.5898&navigate=yes
```
- Ouvre Waze (app ou web)
- Affiche la position exacte
- Démarre la navigation automatiquement
- Alertes trafic en temps réel

### Avantages:

✅ **Précision GPS** - Coordonnées exactes
✅ **Navigation réelle** - Itinéraires optimisés
✅ **Trafic en temps réel** - Via Waze
✅ **Multiplateforme** - Fonctionne sur iOS, Android et Web
✅ **Familiarité** - Les utilisateurs connaissent déjà ces apps

---

## 🔧 Détails techniques

### Structure des coordonnées:

```typescript
interface Location {
  address: string       // "Rue Mohammed V, Casablanca"
  lat: number          // 33.5731
  lng: number          // -7.5898
}
```

### Calcul des prix:

```typescript
Prix final = MAX(
  Prix calculé,
  Prix minimum selon véhicule
)

Prix calculé = 
  Prix de base (15 DH)
  + Distance (3 DH/km triporteur, 5 DH/km Honda)
  + Poids extra (0.5 DH/kg au-delà de 50kg)
  + Volume extra (10 DH/m³ au-delà de 1m³)
  + Manutention (15 DH + 10 DH/personne)
  + Destinations multiples (20 DH/destination)
```

### Géolocalisation:

```javascript
// Demande automatique au chargement
navigator.geolocation.getCurrentPosition(
  (position) => {
    // Position obtenue
    latitude = position.coords.latitude
    longitude = position.coords.longitude
  },
  (error) => {
    // Erreur - utiliser position par défaut (Casablanca)
  }
)
```

---

## 🚀 Prochaines étapes possibles

### Améliorations futures:

1. **Intégration Google Maps API complète**
   - Afficher une vraie carte interactive
   - Autocomplete d'adresses
   - Calcul d'itinéraire en temps réel

2. **Historique des adresses**
   - Sauvegarder les adresses fréquentes
   - Suggestions basées sur l'historique

3. **Zones de livraison**
   - Définir les zones couvertes
   - Vérifier si l'adresse est dans la zone

4. **Favoris d'adresses**
   - "Maison", "Travail", etc.
   - Sélection rapide

---

## ✅ Tests recommandés

### À tester:

1. **Sélection de position actuelle**
   - Autoriser la géolocalisation
   - Vérifier que la position est correcte
   - Confirmer l'adresse

2. **Ouverture Google Maps**
   - Cliquer sur le bouton Google Maps
   - Vérifier que l'app/site s'ouvre
   - Vérifier que la position est correcte

3. **Ouverture Waze**
   - Cliquer sur le bouton Waze
   - Vérifier que l'app/site s'ouvre
   - Vérifier que la navigation démarre

4. **Lieux populaires**
   - Cliquer sur "Centre-ville Casa"
   - Vérifier que l'adresse se remplit
   - Confirmer

5. **Calcul de prix**
   - Créer une livraison simple (5km, triporteur)
   - Vérifier que le prix ≥ 70 DH
   - Créer une livraison Honda
   - Vérifier que le prix ≥ 150 DH

---

## 📞 Support

Pour toute question sur ces modifications:
- Vérifier ce document
- Consulter `/lib/pricing.ts` pour les prix
- Consulter `/components/map-picker-enhanced.tsx` pour la carte

---

**Date de mise à jour:** ${new Date().toLocaleDateString('fr-FR')}
**Version:** 2.0
**Statut:** ✅ Actif
