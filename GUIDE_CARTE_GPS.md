# Guide Complet - Carte GPS et Suivi en Temps Réel

## 🗺️ Vue d'ensemble

CargoExpress intègre maintenant un système de carte GPS interactif complet avec suivi en temps réel des livreurs et visualisation des transporteurs disponibles.

---

## ✅ Fonctionnalités Implémentées

### 1. **Carte de Sélection d'Adresse**
**Fichier:** `/components/map-picker-enhanced.tsx`

- ✅ Sélection d'adresse avec carte interactive
- ✅ Géolocalisation automatique
- ✅ Boutons pour ouvrir Google Maps et Waze
- ✅ Liste de lieux populaires à Casablanca
- ✅ Recherche d'adresse avec suggestions

**Utilisation:**
```tsx
<MapPicker
  onLocationSelect={(location) => {
    setPickupLocation(location)
  }}
  onClose={() => setShowMapPicker(null)}
/>
```

---

### 2. **Carte des Livreurs Disponibles**
**Fichier:** `/components/drivers-map.tsx`

**Quand s'affiche-t-elle ?**
- Lorsque le client valide sa demande de livraison
- Pendant l'état "En attente de livreur"

**Fonctionnalités:**
- ✅ Affiche TOUS les livreurs disponibles à proximité
- ✅ Icônes différentes par type de véhicule:
  - 🟠 Orange = Triporteur
  - 🔵 Bleu = Honda
- ✅ Rayon de recherche visible (3km)
- ✅ Point de collecte marqué en rouge
- ✅ Popup avec infos détaillées de chaque livreur:
  - Nom et note
  - Type de véhicule
  - Capacité max (poids/volume)
  - Nombre de livraisons

**Interface:**
```
┌─────────────────────────────────────┐
│  Recherche d'un livreur             │
│  5 livreurs à proximité             │
├─────────────────────────────────────┤
│                                     │
│      [Carte Interactive]            │
│         🔴 Vous (pickup)            │
│         🟠 Livreur 1                │
│         🔵 Livreur 2                │
│         🟠 Livreur 3                │
│      ⭕ Rayon 3km                   │
│                                     │
└─────────────────────────────────────┘
```

---

### 3. **Carte de Suivi GPS en Temps Réel**
**Fichier:** `/components/tracking-map.tsx`

**Quand s'affiche-t-elle ?**
- Dès que le livreur accepte la livraison
- Pendant tout le trajet (statut "accepted" ou "in-progress")

**Fonctionnalités:**
- ✅ **Suivi en temps réel** du livreur
- ✅ Simulation de mouvement automatique
- ✅ Mise à jour toutes les 2 secondes
- ✅ 3 marqueurs distincts:
  - 🔵 Point de collecte (bleu)
  - 🔴 Livreur en mouvement (rouge, icône camion)
  - 🟢 Destination (vert)
- ✅ Ligne de trajet en pointillés
- ✅ Centrage automatique sur le livreur
- ✅ Boutons pour ouvrir dans Google Maps / Waze
- ✅ Infos distance et durée estimée

**Interface:**
```
┌─────────────────────────────────────┐
│  Livraison en cours                 │
│  Votre livreur est en route         │
├─────────────────────────────────────┤
│                                     │
│      [Carte avec Trajet]            │
│         🔵 Départ                   │
│         ┊┊┊┊┊                      │
│         🔴 Livreur (moving)        │
│         ┊┊┊┊┊                      │
│         🟢 Arrivée                  │
│                                     │
├─────────────────────────────────────┤
│  [Google Maps]  [Waze]              │
├─────────────────────────────────────┤
│  Distance: 5.2 km  |  Durée: 15 min │
└─────────────────────────────────────┘
```

---

## 📱 Parcours Utilisateur Complet

### **Pour l'Expéditeur (Client)**

#### **Étape 1: Création de la demande**
```
1. Sélectionne le type de livraison (Directe / Distribution)
2. Clique sur l'icône carte 🗺️ pour "Point de collecte"
   → Ouvre MapPicker avec géolocalisation
   → Sélectionne l'adresse exacte
3. Clique sur l'icône carte 🗺️ pour "Point de livraison"
   → Sélectionne la destination
4. Remplit les détails (marchandise, poids, etc.)
5. Valide la demande
```

#### **Étape 2: Recherche de livreur**
```
✅ CARTE LIVREURS DISPONIBLES S'AFFICHE AUTOMATIQUEMENT
   - Voit tous les livreurs à proximité
   - Peut cliquer sur chaque livreur pour voir ses infos
   - Voit le rayon de recherche
   - Animation "Recherche en cours..."
```

#### **Étape 3: Livreur accepté**
```
✅ CARTE DE SUIVI GPS S'AFFICHE AUTOMATIQUEMENT
   - Voit le livreur se diriger vers le point de collecte
   - Position mise à jour toutes les 2 secondes
   - Peut ouvrir dans Google Maps ou Waze
   - Voit la distance restante
```

#### **Étape 4: Livraison en cours**
```
✅ CARTE DE SUIVI CONTINUE
   - Voit le livreur se diriger vers la destination
   - Trajet complet visible en pointillés
   - Peut suivre en temps réel
   - Peut contacter le livreur (boutons appel/SMS/WhatsApp)
```

---

## 🎯 Points Techniques

### **Technologies Utilisées**

- **Leaflet** v1.9.4 - Bibliothèque de cartes open-source
- **React-Leaflet** v4.2.1 - Composants React pour Leaflet
- **OpenStreetMap** - Tuiles de carte gratuites
- **Dynamic Import** - Chargement côté client uniquement (évite erreurs SSR)

### **Bibliothèques Ajoutées**

```json
{
  "dependencies": {
    "leaflet": "^1.9.4",
    "react-leaflet": "^4.2.1"
  },
  "devDependencies": {
    "@types/leaflet": "^1.9.12"
  }
}
```

### **Import CSS**

Le CSS de Leaflet est importé globalement dans `app/layout.tsx`:
```tsx
import 'leaflet/dist/leaflet.css'
```

---

## 🚀 Installation et Utilisation

### **1. Installer les dépendances**

```bash
npm install
```

### **2. Lancer en développement**

```bash
npm run dev
```

### **3. Tester les cartes**

1. Créer un compte client
2. Créer une demande de livraison
3. Cliquer sur les icônes 🗺️ pour sélectionner les adresses
4. Valider → La carte des livreurs s'affiche
5. Attendre 3 secondes → Un livreur accepte
6. La carte de suivi GPS s'affiche automatiquement

---

## 🔧 Configuration des Cartes

### **Personnaliser les Icônes**

Dans `tracking-map.tsx` et `drivers-map.tsx`:

```tsx
const truckIcon = new L.Icon({
  iconUrl: 'data:image/svg+xml;base64,' + btoa(`
    <svg>...</svg>
  `),
  iconSize: [40, 40],
  iconAnchor: [20, 20],
})
```

### **Changer la Fréquence de Mise à Jour**

Dans `tracking-map.tsx`:

```tsx
// Actuellement: toutes les 2 secondes
const interval = setInterval(() => {
  // Update position
}, 2000) // ← Changer ici (en millisecondes)
```

### **Modifier le Rayon de Recherche**

Dans `drivers-map.tsx`:

```tsx
<Circle
  center={[pickupLocation.lat, pickupLocation.lng]}
  radius={3000} // ← 3km, changer ici
  pathOptions={{
    color: '#3b82f6',
    fillOpacity: 0.1,
  }}
/>
```

---

## 🎨 Personnalisation des Couleurs

### **Couleurs des Marqueurs**

```tsx
// Point de collecte (bleu)
stroke="#3b82f6" fill="#3b82f6"

// Point de livraison (vert)
stroke="#22c55e" fill="#22c55e"

// Livreur (rouge)
fill="#ef4444" stroke="white"

// Triporteur (orange)
fill="#f59e0b"

// Honda (bleu)
fill="#3b82f6"
```

---

## 📍 Intégration Google Maps / Waze

### **Ouvrir dans Google Maps**

```tsx
const url = `https://www.google.com/maps/dir/?api=1&origin=${pickup.lat},${pickup.lng}&destination=${dest.lat},${dest.lng}`
window.open(url, '_blank')
```

### **Ouvrir dans Waze**

```tsx
const url = `https://waze.com/ul?ll=${dest.lat},${dest.lng}&navigate=yes`
window.open(url, '_blank')
```

---

## 🐛 Résolution de Problèmes

### **Carte ne s'affiche pas**

**Solution:**
```bash
# Vérifier que Leaflet CSS est importé
# Dans app/layout.tsx:
import 'leaflet/dist/leaflet.css'

# Réinstaller les dépendances
rm -rf node_modules package-lock.json
npm install
```

### **Erreur "window is not defined"**

**Solution:**
Les cartes sont déjà importées avec `dynamic` import:
```tsx
const TrackingMap = dynamic(() => import('@/components/tracking-map'), {
  ssr: false, // ← Important !
})
```

### **Marqueurs par défaut ne s'affichent pas**

**Solution:**
Le fix est déjà inclus dans les composants:
```tsx
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://...',
  iconUrl: 'https://...',
  shadowUrl: 'https://...',
})
```

---

## 📊 Performance

### **Optimisations Implémentées**

- ✅ Chargement dynamique (pas de SSR)
- ✅ Mise à jour toutes les 2s (pas en temps réel continu)
- ✅ Nettoyage des intervals avec `clearInterval`
- ✅ Icônes SVG en base64 (pas de requêtes HTTP)
- ✅ Tuiles OpenStreetMap mises en cache par le navigateur

### **Consommation de Données**

- Tuiles carte: ~50KB par chargement
- Mises à jour position: ~1KB toutes les 2s
- Total pour 10 minutes: ~350KB

---

## 🌍 Support des Navigateurs

| Navigateur | Version | Support |
|------------|---------|---------|
| Chrome     | 90+     | ✅ Complet |
| Safari     | 14+     | ✅ Complet |
| Firefox    | 88+     | ✅ Complet |
| Edge       | 90+     | ✅ Complet |
| Mobile     | Tous    | ✅ Complet |

---

## 📱 Expérience Mobile

- ✅ Cartes tactiles (zoom, déplacement)
- ✅ Géolocalisation native
- ✅ Boutons adaptés au tactile
- ✅ Performance optimisée
- ✅ Intégration apps natives (Google Maps, Waze)

---

## 🎯 Prochaines Améliorations Possibles

1. **Géolocalisation en temps réel**
   - Utiliser `navigator.geolocation.watchPosition()`
   - Mettre à jour la position du livreur via API

2. **Historique du trajet**
   - Enregistrer toutes les positions
   - Afficher le trajet complet après livraison

3. **Notifications de proximité**
   - Alerter quand le livreur est à < 500m

4. **Estimation temps réel**
   - Calculer le temps restant avec trafic actuel
   - Intégrer Google Directions API

5. **Mode hors ligne**
   - Télécharger les tuiles à l'avance
   - Continuer à afficher la carte sans connexion

---

## 📞 Support

Pour toute question sur l'implémentation des cartes GPS:
1. Consulter la documentation Leaflet: https://leafletjs.com
2. Consulter la documentation React-Leaflet: https://react-leaflet.js.org

---

## ✅ Résumé

**CargoExpress dispose maintenant de:**
- ✅ Carte de sélection d'adresse interactive
- ✅ Carte des livreurs disponibles en temps réel
- ✅ Suivi GPS du livreur pendant la livraison
- ✅ Intégration Google Maps et Waze
- ✅ Animation fluide et mise à jour automatique
- ✅ Interface mobile optimisée

**Toutes les cartes s'affichent automatiquement au bon moment dans le parcours utilisateur !**
