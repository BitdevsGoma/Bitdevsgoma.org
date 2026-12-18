---
layout: post
type: socratic
title: "Séminaire Socratique #19"
translation_key: socratic-seminar-19
---

### **Programme**

### **Introduction et bienvenue** 

**Mot d'ouverture : Zed**

- Introduction et accueil des participants
- Présentation de la problématique : peut-on bâtir des applications de paiement modernes en ignorant Lightning et les couches supérieures ?
- Introduction aux architectures d'exécution et aux SDKs du jour

### **Première présentation : Au-delà de la couche de base : Lightning, Sidechains et architectures modernes**

**Intervenant : CUBAKA BIRATO Israël **

**Limites de la couche 1 et nécessité d'une couche d'exécution**

- Coût structurel du Layer 1 (blocs ~10 min, capacité limitée) face aux usages quotidiens
- Compromis sécurité, décentralisation, vitesse et liquidité entre Layer 1, Layer 2 et Sidechains
- Question socratique : compromis acceptés en passant de L1 (règlement final) à Lightning ou Liquid

**Panorama des architectures (Greenlight, Spark, Liquid et alternatives)**

- **Greenlight** : nœuds Lightning cloud (CLN) avec clés privées locales (Signer), avantages et dépendances
- **Spark** : transferts d'UTXO hors-chaîne (Statechains), interopérabilité Lightning, retour d'expérience sur la disponibilité (transitions d'opérateurs, seuils de signature, liquidité LSP, modèle de confiance)
- **Liquid Network** : sidechain fédérée (Strong Federations, blocs ~60 s), Confidential Transactions, actifs émis et swaps
- **Autres approches** : nœuds embarqués (LDK), Ark Protocol (vTXOs), Ecash chaumien (Fedimint, Cashu), canaux hébergés / custodial
- Question socratique : arbitrage entre décentralisation théorique et réalité mobile sur le terrain

### **Deuxième présentation : Écosystème applicatif et comparatif des SDKs (Breez SDK, BDK, LNDK, WDK)**

**Intervenant : MUMBERE SALUMU Chrispin**

**Comparatif des kits de développement**

- **BDK (Bitcoin Dev Kit)** : Layer 1 on-chain, descripteurs, UTXO, PSBT, Miniscript
- **LDK (Lightning Dev Kit)** : implémentation modulaire en Rust d'un nœud Lightning embarqué ou serveur
- **LNDK (LND Dev Kit)** : outils et démons modulaires pour étendre un nœud LND existant
- **Breez SDK (Nodeless)** : API unifiée multi-moteurs (Greenlight, Liquid, Spark) et swaps
- **WDK (Wallet Dev Kit)** : intégration unifiée pour portefeuilles auto-hébergés (Bitcoin, Lightning, actifs stables)
- **APIs Core Lightning / LND** : infrastructure backend (gRPC / REST) pour marchands, exchanges et LSP

**Complémentarité, maturité et discussion technique**

- Articuler stockage/épargne (L1 / BDK) et paiements instantanés (L2 / SDKs)
- Évaluer la maturité de l'infrastructure et prévoir des mécanismes de repli en production
- Question socratique : abstraction par les SDKs vs maîtrise des transactions sous-jacentes en cas de panne
- Questions, réponses et perspectives pour 2027

---

### Lieu

L'événement se déroule au **Genesis Bar**

Sis 150, Av. Mayimoto, Q. Kyeshero  
Goma / Nord-Kivu DRC  
Réf : Hôpital DOCS Kyeshero  

[Carte](https://goo.gl/maps/6S79eh2rn5RK3BhEA)

---

### Annonces

Nous poursuivons la série de Séminaires Socratiques pour la communauté de développeurs de Goma.  
Prochain rendez-vous : **Janvier 2027** 

Sponsorisé par **Btrust**.

---

### Rappels importants

- Pas de photos, vidéos ni enregistrements audio.
- [Règle de Chatham House](https://www.chathamhouse.org/about-us/chatham-house-rule)
- Proposez des idées de sujets pour notre prochain séminaire ! [Où trouver des sujets ?](/topics)