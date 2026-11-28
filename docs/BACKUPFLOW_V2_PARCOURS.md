# BackUpFlow V2 — Parcours utilisateur

*Document de travail · Tranquility Suite · branche `evolution-v2`*
*Session du 28/11/2026 (Mac Maison) · base de code auditée : `bca26b2` (`main`), identique sur `evolution-v2` (`280c87a`)*
*Statut : conception en cours. Actes 0 et 1 posés, actes 2 et 3 à concevoir.*

---

## 1. Intention (PRÉSIDENCE)

BackUpFlow est une petite application maison, dédiée à un public très niche (la Cellule Vidéo de L'Étudiant), qui doit avoir tout d'une grande. Elle instaure un **standard sur mesure** : taillé pour nos pratiques, mais assez bien conçu pour fonctionner dans n'importe quelle structure audiovisuelle qui ressemble à la nôtre.

Le parcours doit être une suite de points de contrôle élégants, pratiques et satisfaisants, jamais pénibles, car l'outil sert plusieurs fois par semaine. L'utilisateur doit savoir à tout moment ce qui se passe, pourquoi ça prend du temps, et quand ça finira. À la fin, il doit être sûr que tout est arrivé au bon endroit, avec les moyens de le vérifier.

Cadre non négociable : les trois lois du Workflow Captif et leur corollaire (règle de preuve, D335) : une app de la Suite ne prétend jamais avoir accompli ce qu'elle n'a pas accompli.

---

## 2. Le parcours en quatre actes

| Acte | Ce que ressent l'utilisateur | Contenu |
|---|---|---|
| **0. JE TE CONNAIS** | « L'app sait qui je suis et d'où je reviens. » | Scénario de tournage + profil de l'utilisateur |
| **1. PRÉPARATION** | « Tout est branché, rien n'est oublié. » | Points de contrôle validés seuls quand tout va bien |
| **2. EN ROUTE** | « Je sais ce qui se passe et quand ça finit. » | Déroulé en direct : étape, raison de l'attente, temps restant réel — *à concevoir* |
| **3. BILAN** | « Tout est arrivé, et je peux le vérifier. » | Fin calme, preuves constatées et vérifiables — *à concevoir* |

---

## 3. Acte 0 — JE TE CONNAIS

### Deux axes croisés

- **Le scénario** (le contexte) : la configuration de tournage, parmi les grandes pratiques de la Cellule.
- **Le profil** (la personne) : ses habitudes — disque habituel, branchements, réglages.

**Scénario + profil = acte 1 déjà prêt.** La liste des points de contrôle se construit selon le scénario.

### Scénarios (premier jet)

| Scénario | Poste | Source |
|---|---|---|
| **STUDIO A** | MacBook du Studio A | T7 A, lu à travers l'ATEM A |
| **STUDIO B** | Ordinateur individuel (ATEM Software Control + BackUpFlow) — à venir | T7 B, lu à travers l'ATEM B |
| **T7 VISITEUR** (exception) | MacBook du Studio A | T7 B déplacé : reconnu, autorisé, signalé dans le bilan |
| **EXTÉRIEUR** | Au choix | Cartes mémoire Sony (A7S III, ZV-E10) |
| **MULTICAM** | Selon le studio | Le programme d'abord, puis les ISO |
| **HORS PISTE** | Au choix | Autorisé, visible et tracé |

### Trois principes

1. **L'app propose, l'utilisateur confirme.** Exemple : elle voit l'ATEM B sur le réseau ou reconnaît le T7 B, elle propose « Studio B ? », un clic suffit.
2. **Les scénarios appartiennent à la Suite** : décrits comme des données partagées, jamais codés en dur (Loi 2). C'est ce qui rend l'app adaptable à une autre structure sans toucher au code.
3. **Le hors-piste est autorisé mais assumé** : visible, tracé, rappelé au bilan (Loi 3).

### Trois signatures reconnues

| Signature | Ce que l'app reconnaît | Apport |
|---|---|---|
| **Le support** | Carte d'identité de chaque disque : identifiant unique (stable même si renommé), rôle, studio, **photo** | Afficher l'image réelle du disque (ex. T7 Studio A rouge pourpre, câble noir) pour comparer d'un coup d'œil avec ce qui est branché |
| **Le contenu** | Nomenclature constante des cartes Sony | « Carte Sony, 42 clips, 1 h 12 » : source reconnue et comptée avant de commencer |
| **La provenance** | Lieu précis du tournage | Déduite quand possible, demandée en un clic sinon ; attachée aux rushes jusqu'au bilan |

Un support inconnu ne passe jamais en silence : « SUPPORT INCONNU » + proposition de l'enregistrer (photo, rôle, studio).

---

## 4. Acte 1 — PRÉPARATION

### Principe : c'est l'app qui vérifie, pas l'utilisateur

Chaque point se valide seul dès que l'app constate que c'est bon. L'utilisateur ne s'arrête que sur un point rouge, avec un message clair et un code `BKF-xxx`. Un bon jour, l'acte 1 dure quelques secondes.

> **Ce que l'app peut faire, elle le fait. Ce qu'elle ne peut pas faire, elle le mesure. Ce qu'elle ne peut pas mesurer, elle le fait constater par l'humain, photo à l'appui.**

### Points de contrôle — scénario STUDIO A

| # | Point | Ce que l'app constate |
|---|---|---|
| 0 | **QUI ET OÙ** | Profil + scénario déduit (ATEM A visible → Studio A) |
| 1 | **ADAPTATEUR ETHERNET** | Le bon adaptateur, sur le port attitré, liaison à 1 Gb/s |
| 2 | **ATEM A** | Il répond |
| 3 | **T7 STUDIO A** | Reconnu (photo), lisible à travers l'ATEM ; fichiers, poids et durée comptés ; débit de lecture mesuré |
| 4 | **SSD1 STUDIO** | Reconnu (photo), branché, place suffisante |
| 5 | **SSD PROFIL** | Reconnu (photo), branché en direct, place suffisante |
| 6 | **NAS** | Monté par l'app elle-même (identifiants dans le Trousseau), débit Wi-Fi mesuré, place disponible |
| 7 | **COMPRESSEUR** | Embarqué et prêt — sinon arrêt avant lancement |
| 8 | **GOFILE** | Joignable |
| 9 | **MONDAY** | Joignable, fiche du projet trouvée |
| 10 | **NOM DU PROJET** | Pré-rempli selon la convention |
| 11 | **PLAN DE VOL** | Étapes et durée estimée à partir des débits mesurés → bouton **LANCER** |

---

## 5. La chaîne de destinations (rappel PRÉSIDENCE)

```
RUSHES (T7 via ATEM, ou cartes Sony)
   │
   ├─► 1. SSD1 STUDIO ............ copie locale du studio (taille originale)
   ├─► 2. SSD PROFIL ............. copie personnelle (taille originale)
   │
   └─► 3. COMPRESSION
          ├─► 4. NAS ............. copie distante, compressée uniquement
          └─► 5. GOFILE .......... original + compressé
                  └─► 6. MONDAY .. lien Gofile inscrit, puis relu
```

**Règle actée :** en V2, la compression est obligatoire et le NAS reçoit toujours et uniquement la version compressée. Le filet de secours D334 (originaux vers le NAS quand la compression n'a pas lieu) reste sur `main` jusqu'à la sortie de la V2.

---

## 6. Principe de copie V2 — lecture unique, écriture double, avec empreintes

1. **Une seule lecture de la source**, par petits morceaux, chaque morceau écrit sur le SSD1 Studio et le SSD profil. La chaîne ATEM ne travaille qu'une fois.
2. **Empreinte calculée pendant la lecture** (algorithme rapide adapté aux gros fichiers vidéo).
3. **Écriture sous un nom provisoire**, renommé seulement quand le fichier est complet : jamais de fichier à moitié copié sous son vrai nom.
4. **Vérification** : relecture des deux copies (locale, rapide), empreintes comparées à la source, résultat fichier par fichier au bilan.
5. **Coupure** : reprise au fichier interrompu ; si un disque décroche, l'autre continue et l'incident est signalé.
6. **Progression réelle** : débit mesuré en direct, vrai temps restant.
7. **La source n'est plus relue** : compression et Gofile partent de la copie locale vérifiée.

Ordres de grandeur théoriques pour 30 Go (à mesurer au banc d'essai) : méthode actuelle environ 10 min, lecture unique environ 5 min. Repli possible si obstacle technique : source → SSD1, puis SSD1 → SSD profil.

---

## 7. Environnement matériel et réseau

- **Un T7 = un ATEM, en permanence.** Le T7 du Studio A ne bouge jamais. Le T7 du Studio B ne devrait plus bouger une fois les ordinateurs individuels équipés.
- **Studio B, à venir** : ATEM Software Control + BackUpFlow sur les ordinateurs individuels des personnes qui font les sauvegardes.
- **Adaptateur USB-C / Ethernet** : branché en direct sur le MacBook (jamais sur un hub), modèle Gigabit fiable et reconnu par macOS sans pilote, câble court, boîtier métal. Sécurisé par une attache anti-arrachement et un port attitré étiqueté. Même kit pour tous les postes (Loi 2). BackUpFlow reconnaît l'adaptateur et vérifie la liaison à 1 Gb/s.
- **Réseau vers NAS, Gofile et Monday** : Wi-Fi, aujourd'hui robuste dans les deux studios.
  - **Levier A (par défaut)** : BackUpFlow contrôle quand même — débit mesuré, durée réaliste, reprise des envois coupés, vérification à l'arrivée.
  - **Levier B (évolution)** : switch réseau au studio (ATEM + poste + prise murale), une fois le câblage des studios terminé.

---

## 8. Catalogue des pannes d'environnement vécues

| Panne | Prise en charge | Comment |
|---|---|---|
| NAS pas monté (Cmd+K oublié) | Totale | L'app monte le NAS elle-même |
| Câble de charge au lieu d'un câble de données | Partielle | Vitesse réelle de raccordement lue ; arrêt + photo du bon câble et du bon port |
| Adaptateur USB-C / Ethernet mal enfoncé | Partielle | Test de réponse et de débit ; guidage avec image |
| Chaîne T7 → ATEM → Ethernet → hub → Mac peu fiable | Partielle | Adaptateur direct sans hub + test de débit avant lancement + copie reprenable et vérifiée |
| Compresseur absent | Totale | Embarqué dans l'app |
| Lien Gofile mort ou incomplet | Totale | Lien interrogé après l'envoi, présence des fichiers vérifiée |
| Lien absent de Monday | Totale | Écriture puis relecture de Monday |

---

## 9. Audit du code actuel (`bca26b2`) — écarts avec le chemin annoncé

Fichiers lus : `main.js` (workflow standard et multicam, Gofile, Monday), `modules/storage.js` (copie), `renderer.js` (fin de parcours et mise à jour Monday).

| Maillon | Chemin annoncé | Code actuel | Verdict |
|---|---|---|---|
| Copie SSD1 Studio puis SSD profil | L'un après l'autre | Les deux en même temps, chacun lu depuis la source | Écart |
| Compression | Obligatoire | Option | Écart (Loi 1) |
| NAS compressé | Après compression | Oui, mais après Gofile | Écart d'ordre |
| Gofile original + compressé | Obligatoire | Option (auto ou proposé à la fin) | Écart (Loi 1) |
| Lien dans Monday | Oui | Oui (statut « 3 - BACKUPÉ » + lien), jamais relu | À blinder |

### Écarts

1. **Double lecture de la source** : deux copies simultanées depuis le T7, double charge sur la chaîne ATEM (`storage.js`, `copyToBothDestinations`).
2. **Lien Gofile perdu si le NAS échoue** : l'échec NAS fait déclarer toute la sauvegarde en erreur, donc pas de mise à jour Monday alors que le lien Gofile existe.
3. **Multicam = autre chaîne** : pas de Gofile, compression seulement si NAS coché, originaux envoyés au NAS en silence si HandBrake manque, dossier existant écrasé sans prévenir (`overwrite: true`).
4. **SSD profil et SSD1 Studio sur le même dossier** : une seule copie faite, sans prévenir l'utilisateur.

### Angles morts (règle de preuve)

5. **Copies jamais vérifiées** ; progression de copie simulée (vitesse supposée de 100 Mo/s, `storage.js`, `copyFile`).
6. **Fin de parcours encore mensongère côté écran** : écran de succès, GIF, mail « succès » et Monday « BACKUPÉ » même si le NAS a été sauté ou si Gofile a échoué. La réparation du 27/11 a corrigé `main.js`, pas `renderer.js`.
7. **Rien n'est vérifié après coup** : lien Gofile jamais testé, Monday jamais relu.
8. **Vidéos renommées** `NOMPROJET_1.mp4`, `NOMPROJET_2.mp4`… : le nom d'origine Sony (`C0001`) disparaît des copies.

### Bonnes bases existantes

Montage SMB du NAS et reconnexion (3 tentatives), contrôle d'espace disque, écriture du statut et du lien dans Monday.

### Non lu à ce stade

`modules/compression.js`, `modules/upload.js`, `modules/import.js` en détail ; réglages réels du poste du Studio A (`~/.backupflow/settings.json`).

---

## 10. Questions ouvertes et points mis de côté

1. **Inventaire des supports en circulation** (T7, SSD1, SSD profils, types de cartes) avec rôle et signe distinctif — pour le registre et les photos.
2. **Registre du matériel** : propre à BackUpFlow, ou partagé avec PAYLOAD à l'échelle de la Suite ? (MISSION CONTROL)
3. **T7 du Studio A détecté hors de son ATEM** : bloquer, ou autoriser avec trace ?
4. **Ordre NAS / Gofile** et conduite à tenir quand un envoi échoue (ne jamais perdre le lien Gofile ni la mise à jour Monday partielle).
5. **Renommage des vidéos** : garder `NOMPROJET_n`, conserver le nom Sony, ou les deux (traçabilité vers la carte) ?
6. **Structure exacte des cartes Sony** à constater sur une vraie carte (attendu : `PRIVATE/M4ROOT/CLIP`, `C0001.MP4` + XML).
7. **Photos des supports** : traitement visuel homogène conforme à la Design Reference.
8. **Références d'achat** : adaptateur USB-C / Ethernet et attache anti-arrachement.
9. **Multi-poste Studio B** : profils portables (D3) et couche `_machines` pour les chemins.
10. **Actes 2 (EN ROUTE) et 3 (BILAN)** à concevoir.
11. **Protocole de labo** : test rejouable avec un cobaye de l'équipe (consigne unique, pensée à voix haute, vérification croisée, débrief court), mesure de départ sur la version actuelle, puis comparaison avec la V2.
12. **Banc d'essai** : FFmpeg contre HandBrake Fast 1080p30, et débit réel de lecture du T7 à travers l'ATEM.

---

## 11. Décisions de la session (numérotation à confirmer au Plan Directeur)

- Parcours en quatre actes : JE TE CONNAIS, PRÉPARATION, EN ROUTE, BILAN
- Acte 0 : scénario + profil ; scénarios en données partagées ; hors-piste autorisé et tracé
- Reconnaissance des supports par signature, avec photo réelle dans l'interface
- Acte 1 : points de contrôle validés automatiquement par l'app ; principe « faire, mesurer, faire constater »
- Un T7 reste en permanence sur son ATEM ; scénario d'exception T7 VISITEUR
- Adaptateur Ethernet en direct, sécurisé, port attitré, même kit pour tous ; switch réseau en évolution
- Wi-Fi conservé (levier A) mais contrôlé par l'app
- Compression obligatoire en V2, NAS compressé uniquement ; filet D334 conservé sur `main` jusqu'à la V2
- Copie V2 : lecture unique, écriture double, avec empreintes
- Le retour terrain ne dépend d’aucune personne en particulier : il passe par un protocole de labo rejouable, avec n'importe quel utilisateur naturel de BackUpFlow
