# Guide de Communication - CargoExpress

## 📞 Fonctionnalités de Communication

L'application CargoExpress dispose de fonctionnalités complètes de communication entre clients et livreurs.

---

## ✨ Fonctionnalités Disponibles

### 1. **Appel Téléphonique**
- ✅ Appel direct depuis l'application
- ✅ Ouvre l'application Téléphone native
- ✅ Fonctionne sur iOS et Android
- ✅ Numéro pré-rempli automatiquement

### 2. **Envoi de SMS**
- ✅ Envoi de messages texte
- ✅ Ouvre l'application Messages native
- ✅ Message pré-rempli automatiquement
- ✅ Compatible iOS et Android

### 3. **WhatsApp**
- ✅ Conversation via WhatsApp
- ✅ Ouvre WhatsApp si installé
- ✅ Sinon ouvre web.whatsapp.com
- ✅ Message de démarrage personnalisé

---

## 🎯 Où Trouver les Boutons de Communication

### Pour les Clients (Expéditeurs)

Les boutons de communication apparaissent dans la section **"Livraison en cours"** :

1. **Pendant la livraison active**
   - Bouton "Appeler" - Lance un appel direct au livreur
   - Bouton "SMS" - Envoie un SMS au livreur
   - Bouton "WhatsApp" - Ouvre une conversation WhatsApp

2. **Utilisation**
   ```
   📦 Livraison en cours
   ├── Informations du livreur
   ├── Points de collecte/livraison
   ├── Distance et durée
   └── [Appeler] [SMS] [WhatsApp] ← Boutons de communication
   ```

### Pour les Livreurs

Les boutons de communication apparaissent à deux endroits :

1. **Dans "Livraison active"**
   - Après avoir accepté une livraison
   - Permet de contacter le client facilement

2. **Dans "Nouvelles demandes"**
   - Le numéro du client est affiché
   - Possibilité de contacter avant d'accepter

---

## 💡 Comment Ça Marche

### Appel Téléphonique

```typescript
// Le système utilise le protocole tel:
tel:+212612345678

// Sur mobile, cela ouvre automatiquement l'app Téléphone
```

**Exemple d'utilisation :**
1. Client clique sur "Appeler"
2. L'application Téléphone s'ouvre
3. Le numéro du livreur est déjà composé
4. Client appuie sur le bouton d'appel vert

### SMS

```typescript
// Le système utilise le protocole sms:
// iOS: sms:+212612345678&body=Message
// Android: sms:+212612345678?body=Message
```

**Exemple d'utilisation :**
1. Client clique sur "SMS"
2. L'application Messages s'ouvre
3. Numéro du destinataire pré-rempli
4. Message par défaut suggéré
5. Client peut modifier et envoyer

### WhatsApp

```typescript
// Le système utilise l'API WhatsApp
https://wa.me/212612345678?text=Message
```

**Exemple d'utilisation :**
1. Client clique sur "WhatsApp"
2. Si WhatsApp est installé : ouvre l'app
3. Sinon : ouvre WhatsApp Web
4. Conversation prête avec message pré-rempli

---

## 🔧 Détails Techniques

### Formats de Numéros Supportés

```typescript
// Formats marocains acceptés
+212 6 12 34 56 78
212612345678
0612345678

// Le système nettoie et formate automatiquement
```

### Messages par Défaut

**Pour le client contactant le livreur :**
```
Bonjour [Nom du livreur], 
je suis votre client pour la livraison vers [Adresse]
```

**Pour le livreur contactant le client :**
```
Bonjour [Nom du client], 
je suis votre livreur pour la livraison
```

---

## 📱 Compatibilité

### Appels Téléphoniques
- ✅ iOS (Safari, Chrome)
- ✅ Android (Chrome, Samsung Internet)
- ✅ PWA installée
- ⚠️ Nécessite un appareil mobile avec fonction téléphone

### SMS
- ✅ iOS (Safari, Chrome)
- ✅ Android (Chrome, Samsung Internet)
- ✅ PWA installée
- ⚠️ Nécessite l'app Messages installée

### WhatsApp
- ✅ iOS (Safari, Chrome)
- ✅ Android (Chrome, Samsung Internet)
- ✅ PWA installée
- ✅ Desktop (ouvre WhatsApp Web)
- ℹ️ Si WhatsApp non installé → WhatsApp Web

---

## 🎨 Interface Utilisateur

### Styles des Boutons

**Mode Horizontal (par défaut) :**
```
[📞 Appeler] [💬 SMS] [📱 WhatsApp]
```

**Mode Vertical :**
```
┌──────────────────┐
│  📞 Appeler      │
├──────────────────┤
│  💬 SMS          │
├──────────────────┤
│  📱 WhatsApp     │
└──────────────────┘
```

### Couleurs
- **Appeler** : Bleu primaire
- **SMS** : Bordure (outline)
- **WhatsApp** : Vert #25D366 (couleur officielle WhatsApp)

---

## 🌍 Support Multilingue

Les boutons sont traduits en 3 langues :

| Français | العربية | English |
|----------|---------|---------|
| Appeler | اتصال | Call |
| SMS | رسالة نصية | SMS |
| WhatsApp | واتساب | WhatsApp |

---

## ⚙️ Configuration

### Activer/Désactiver WhatsApp

```tsx
<CommunicationButtons
  phoneNumber="+212612345678"
  name="Mohammed"
  showWhatsApp={false}  // Masque le bouton WhatsApp
/>
```

### Changer le Message Par Défaut

```tsx
<CommunicationButtons
  phoneNumber="+212612345678"
  name="Mohammed"
  defaultMessage="Message personnalisé"
/>
```

### Changer le Layout

```tsx
<CommunicationButtons
  phoneNumber="+212612345678"
  name="Mohammed"
  variant="vertical"  // ou "horizontal"
/>
```

---

## 🔒 Sécurité et Confidentialité

### Protection des Numéros
- ✅ Les numéros ne sont jamais exposés dans l'URL
- ✅ Communication directe appareil à appareil
- ✅ Aucun serveur intermédiaire
- ✅ Pas de stockage des communications

### Permissions Requises
- **Appels** : Permission téléphone (gérée par le système)
- **SMS** : Permission SMS (gérée par le système)
- **WhatsApp** : Aucune permission spéciale

---

## 🐛 Dépannage

### Le bouton "Appeler" ne fonctionne pas
**Causes possibles :**
- Appareil sans fonction téléphone (tablette WiFi)
- Navigateur bloquant les protocoles tel:
- Mode avion activé

**Solutions :**
- Utiliser WhatsApp ou SMS à la place
- Copier le numéro manuellement

### WhatsApp s'ouvre dans le navigateur
**Cause :**
- WhatsApp n'est pas installé sur l'appareil

**Solution :**
- C'est normal, WhatsApp Web fonctionne très bien
- Ou installer l'application WhatsApp

### Les messages SMS ne sont pas pré-remplis
**Cause :**
- Limitation de certains navigateurs iOS

**Solution :**
- Le numéro est quand même pré-rempli
- Taper le message manuellement

---

## 📈 Améliorations Futures Possibles

### Chat In-App (En développement)
- 💬 Messagerie intégrée temps réel
- 📸 Envoi de photos
- 📍 Partage de position
- 🔔 Notifications push

### Appels VoIP (Planifié)
- 📞 Appels via Internet
- 💰 Réduction des coûts
- 🌍 Appels internationaux gratuits
- 🎙️ Qualité HD

### Historique des Communications
- 📋 Liste des appels effectués
- 💬 Historique des messages
- ⏱️ Durée des appels
- 📊 Statistiques

---

## 💼 Cas d'Usage

### Scénario 1 : Client veut préciser l'adresse
```
1. Client : Clique sur "Appeler"
2. Téléphone s'ouvre avec le numéro du livreur
3. Client : Explique les détails de l'adresse
4. Livreur : Note les informations
```

### Scénario 2 : Livreur est bloqué dans le traffic
```
1. Livreur : Clique sur "WhatsApp"
2. WhatsApp s'ouvre
3. Livreur : "Désolé, embouteillage, j'arrive dans 10 min"
4. Client : Reçoit la notification
```

### Scénario 3 : Changement de destination
```
1. Client : Clique sur "SMS"
2. Messages s'ouvre
3. Client : "Nouvelle adresse : [nouvelle adresse]"
4. Livreur : Reçoit le SMS et met à jour GPS
```

---

## 📚 Ressources

### Code Source
```
/lib/communication.ts          - Fonctions d'appel/SMS/WhatsApp
/components/communication-buttons.tsx - Composant des boutons
```

### Documentation API
- [Protocol Handlers](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/registerProtocolHandler)
- [WhatsApp Click to Chat](https://faq.whatsapp.com/general/chats/how-to-use-click-to-chat/)
- [iOS URL Schemes](https://developer.apple.com/library/archive/featuredarticles/iPhoneURLScheme_Reference/)

---

## ✅ Checklist d'Utilisation

- [ ] Les numéros de téléphone sont au format marocain (+212)
- [ ] Les boutons apparaissent dans les livraisons actives
- [ ] Test d'appel fonctionne
- [ ] Test SMS fonctionne
- [ ] Test WhatsApp fonctionne
- [ ] Messages par défaut sont pertinents
- [ ] Interface responsive sur mobile
- [ ] Traductions correctes dans les 3 langues

---

## 📞 Support

Pour toute question sur les fonctionnalités de communication :
- Consultez ce guide
- Vérifiez la compatibilité de votre appareil
- Testez sur un vrai appareil mobile (pas l'émulateur)

---

**CargoExpress** - Communication simplifiée entre clients et livreurs 🚚💬
