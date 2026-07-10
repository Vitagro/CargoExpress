# Guide des Nouvelles Fonctionnalités CargoExpress

## Vue d'ensemble

Deux nouvelles fonctionnalités majeures ont été ajoutées à CargoExpress :

1. **Livraison Directe vs Distribution Multiple**
2. **Calcul Automatique du Prix avec Prix Minimum**

---

## 1. Types de Livraison

### Livraison Directe (Par défaut)
- **Description** : Livraison d'un point A à un point B
- **Cas d'usage** : Transport simple d'une marchandise vers un seul destinataire
- **Exemple** : Livrer un canapé de votre domicile à l'appartement d'un client

### Distribution Multiple
- **Description** : Livraison depuis un point de collecte vers plusieurs destinations
- **Cas d'usage** : Livraison de colis à plusieurs clients dans différents endroits
- **Exemple** : Restaurant qui livre des repas à 5 clients différents

### Comment choisir ?

**Interface Utilisateur :**
- Sur le formulaire de demande de livraison, l'utilisateur voit deux cartes :
  - 🚚 **Livraison directe** - Un seul destinataire
  - 📦 **Distribution** - Plusieurs destinataires

**Fonctionnement Distribution :**
1. L'utilisateur sélectionne "Distribution"
2. Un formulaire apparaît pour ajouter plusieurs destinations
3. Chaque destination comprend :
   - Adresse de livraison (avec sélection sur carte)
   - Nom du destinataire
   - Téléphone du destinataire
   - Notes optionnelles (instructions spéciales)
4. Bouton "Ajouter une destination" pour en ajouter plus
5. Minimum 1 destination, maximum illimité

---

## 2. Système de Tarification Automatique

### Principe de Fonctionnement

Le prix est calculé **automatiquement** dès que l'utilisateur remplit les informations suivantes :
- Point de collecte
- Destination(s)
- Poids de la marchandise (optionnel)
- Volume de la marchandise (optionnel)
- Type de véhicule préféré
- Besoin de manutention

### Structure des Prix

#### Prix Minimum
- **Triporteur** : 30 DH minimum
- **Honda** : 50 DH minimum

#### Composantes du Prix

1. **Prix de base** : 15 DH
   - Frais fixes pour toute livraison

2. **Distance**
   - Triporteur : 3 DH/km
   - Honda : 5 DH/km
   - Exemple : 10 km en triporteur = 30 DH

3. **Poids**
   - Gratuit jusqu'à 50 kg
   - Au-delà : 0.5 DH par kg supplémentaire
   - Exemple : 75 kg = 25 kg × 0.5 = 12.5 DH

4. **Volume**
   - Gratuit jusqu'à 1 m³
   - Au-delà : 10 DH par m³ supplémentaire
   - Exemple : 2.5 m³ = 1.5 m³ × 10 = 15 DH

5. **Manutention**
   - Prix de base : 15 DH
   - Par personne supplémentaire : +10 DH
   - Exemple : 3 personnes = 15 + (2 × 10) = 35 DH

6. **Destinations multiples** (Distribution)
   - Première destination : incluse
   - Chaque destination supplémentaire : +20 DH
   - Exemple : 4 destinations = 0 + (3 × 20) = 60 DH

7. **Express** (option future)
   - Supplément de 50% sur le prix total

### Exemple de Calcul Complet

**Scénario** : Livraison en Honda avec 3 destinations, 80 kg, 1.5 m³, manutention 2 personnes

```
Prix de base                    : 15 DH
Distance (15 km × 5 DH)        : 75 DH
Poids extra (30 kg × 0.5)      : 15 DH
Volume extra (0.5 m³ × 10)     : 5 DH
Manutention (2 personnes)      : 25 DH
Destinations extra (2 × 20)    : 40 DH
─────────────────────────────────────
Sous-total                     : 175 DH
Prix minimum Honda             : 50 DH
─────────────────────────────────────
PRIX FINAL                     : 175 DH ✓
```

### Affichage du Prix

**Sur l'Interface Client :**

1. **Carte de Prix Estimé**
   - Grand chiffre avec le prix final
   - Badge "Prix minimum" si applicable
   - Texte "Prix calculé automatiquement"

2. **Détails du Prix** (bouton info)
   - Liste complète de toutes les composantes
   - Chaque ligne montre : composante et montant
   - Exemple :
     ```
     Prix de base: 15 DH
     Distance (10km × 3 DH): 30 DH
     Manutention: 15 DH
     Prix minimum appliqué: 30 DH
     ```

3. **Actions**
   - Bouton "Accepter ce prix" → Procéder avec le prix calculé
   - Bouton "Modifier le prix" → Proposer un prix différent

---

## 3. Utilisation de l'Application

### Pour les Expéditeurs (Clients)

#### Livraison Directe Standard

1. Ouvrir l'onglet "Expéditeur"
2. Sélectionner "Livraison directe"
3. Remplir :
   - Point de collecte (avec carte)
   - Point de livraison (avec carte)
   - Type de marchandise
   - Poids et volume
   - Informations du destinataire
4. **Le prix s'affiche automatiquement**
5. Options :
   - Accepter le prix proposé
   - Modifier le prix si vous voulez offrir plus/moins
6. Cliquer "Demander une livraison"

#### Distribution Multiple

1. Ouvrir l'onglet "Expéditeur"
2. Sélectionner "Distribution"
3. Remplir :
   - Point de collecte (votre adresse/restaurant)
   - Type de marchandise
   - Poids et volume totaux
4. **Ajouter les destinations** :
   - Destination 1 : Adresse, nom, téléphone
   - Cliquer "Ajouter une destination"
   - Destination 2 : Adresse, nom, téléphone
   - Etc.
5. **Le prix s'affiche automatiquement** (avec supplément pour destinations multiples)
6. Accepter ou modifier le prix
7. Cliquer "Demander une livraison"

### Pour les Livreurs

**Affichage des Demandes :**
- Les demandes de livraison directe et distribution s'affichent dans "Nouvelles demandes"
- Badge visible : "Distribution (3 destinations)" ou "Livraison directe"
- Le prix affiché inclut tous les suppléments
- Liste des destinations multiples visible avant d'accepter

**Acceptation :**
- Le livreur voit le prix final calculé
- Peut accepter ou refuser la demande
- Pour distribution : itinéraire optimisé des destinations

---

## 4. Avantages du Système

### Pour les Clients
✅ **Transparence** : Prix connu immédiatement, pas de surprise
✅ **Équité** : Prix basé sur des facteurs objectifs
✅ **Flexibilité** : Peut toujours modifier le prix si besoin
✅ **Gain de temps** : Plus besoin de négocier le prix
✅ **Distribution efficace** : Une seule demande pour plusieurs livraisons

### Pour les Livreurs
✅ **Rémunération juste** : Prix calculé selon la complexité réelle
✅ **Visibilité** : Voir tous les détails avant d'accepter
✅ **Planification** : Savoir combien de destinations pour distribution
✅ **Revenu prévisible** : Prix standardisé et transparent

### Pour la Plateforme
✅ **Automatisation** : Moins de litiges sur les prix
✅ **Scalabilité** : Système gérant automatiquement la tarification
✅ **Données** : Analytics précises sur la structure des coûts
✅ **Optimisation** : Possibilité d'ajuster les paramètres de prix

---

## 5. Configuration Technique

### Paramètres de Prix (lib/pricing.ts)

Vous pouvez ajuster les prix dans le fichier de configuration :

```typescript
const PRICING_CONFIG = {
  MINIMUM_PRICE: 30,              // Prix minimum triporteur
  MINIMUM_PRICE_HONDA: 50,        // Prix minimum Honda
  BASE_PRICE: 15,                 // Prix de départ
  PRICE_PER_KM_TRIPORTEUR: 3,     // DH/km triporteur
  PRICE_PER_KM_HONDA: 5,          // DH/km Honda
  PRICE_PER_KG_EXTRA: 0.5,        // DH/kg au-delà de 50kg
  WEIGHT_THRESHOLD: 50,           // Seuil poids gratuit (kg)
  PRICE_PER_M3_EXTRA: 10,         // DH/m³ au-delà de 1m³
  VOLUME_THRESHOLD: 1,            // Seuil volume gratuit (m³)
  HANDLING_BASE: 15,              // Prix base manutention
  HANDLING_PER_PERSON: 10,        // DH par personne supplémentaire
  MULTI_DEST_ADDITIONAL: 20,      // DH par destination extra
}
```

### Modification des Prix

Pour changer les prix :

1. Ouvrir `/lib/pricing.ts`
2. Modifier les valeurs dans `PRICING_CONFIG`
3. Sauvegarder
4. L'application utilisera automatiquement les nouveaux prix

**Exemple** : Pour augmenter le prix minimum à 35 DH :
```typescript
MINIMUM_PRICE: 35,  // Au lieu de 30
```

---

## 6. Traductions

Les nouvelles fonctionnalités sont disponibles en **3 langues** :

### Français
- "Livraison directe" / "Distribution"
- "Prix estimé" / "Prix minimum"
- "Ajouter une destination"

### Arabe
- "توصيل مباشر" / "توزيع"
- "السعر المقدر" / "الحد الأدنى للسعر"
- "إضافة وجهة"

### Anglais
- "Direct delivery" / "Distribution"
- "Estimated price" / "Minimum price"
- "Add destination"

---

## 7. Tests Recommandés

### Test 1 : Livraison Directe Simple
1. Créer une livraison directe de 5 km
2. Vérifier que le prix affiché est ≥ 30 DH
3. Vérifier les détails du prix

### Test 2 : Distribution Multiple
1. Créer une distribution avec 3 destinations
2. Vérifier le supplément de 40 DH (2 destinations extra × 20)
3. Vérifier que toutes les destinations sont enregistrées

### Test 3 : Prix Minimum
1. Créer une livraison de 1 km seulement
2. Vérifier que le prix reste à 30 DH (minimum)
3. Vérifier le badge "Prix minimum"

### Test 4 : Manutention
1. Activer manutention avec 3 personnes
2. Vérifier le supplément de 35 DH (15 + 2×10)
3. Voir le détail dans la ventilation

### Test 5 : Modification de Prix
1. Calculer un prix automatique
2. Cliquer "Modifier le prix"
3. Entrer un prix personnalisé
4. Vérifier qu'il remplace le prix calculé

---

## 8. Foire Aux Questions (FAQ)

**Q: Le client peut-il refuser le prix automatique ?**
R: Oui, il peut cliquer "Modifier le prix" et proposer un montant différent.

**Q: Quelle est la distance maximale pour une livraison ?**
R: Pas de limite technique, mais le prix augmente avec la distance.

**Q: Combien de destinations maximum pour une distribution ?**
R: Pas de limite technique, mais le prix augmente de 20 DH par destination supplémentaire.

**Q: Le livreur peut-il négocier le prix ?**
R: Non, le livreur voit le prix final et peut accepter ou refuser la demande complète.

**Q: Comment sont calculées les distances pour distribution ?**
R: La distance totale = collecte → destination 1 → destination 2 → ... → destination N

**Q: Le prix minimum s'applique-t-il aux distributions ?**
R: Oui, 30 DH pour triporteur, 50 DH pour Honda, même si calculé moins.

---

## 9. Améliorations Futures

### Court Terme (1-2 mois)
- [ ] Mode Express (+50% pour livraison urgente)
- [ ] Optimisation d'itinéraire pour distributions
- [ ] Historique des prix pour analytics

### Moyen Terme (3-6 mois)
- [ ] Prix dynamiques selon demande/heure
- [ ] Réductions pour clients réguliers
- [ ] Pack distribution (tarif dégressif)

### Long Terme (6+ mois)
- [ ] IA pour prédiction des prix
- [ ] Système de points fidélité
- [ ] Abonnements mensuels

---

## 10. Support

Pour toute question ou problème :

1. **Documentation technique** : Voir `/lib/pricing.ts` et `/lib/types.ts`
2. **Traductions** : Voir `/lib/language-context.tsx`
3. **Interface client** : Voir `/components/client-view.tsx`
4. **Composants** : Voir `/components/multi-destination-form.tsx` et `/components/price-display.tsx`

---

**Version** : 2.0.0
**Date** : Janvier 2025
**Auteur** : Équipe CargoExpress
