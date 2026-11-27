# BackUpFlow V2 — État des lieux du parcours actuel

*27/11/2026 · lecture seule du code · branche `evolution-v2` (base : `main` @ `bca26b2`, version 1.12.06.26)*
*Fichiers lus : `index.html`, `renderer.js`, `main.js`, `modules/upload.js`, `modules/storage.js`, `modules/import.js`*

---

## 1. Le parcours tel qu'il existe

| # | Écran | Ce que voit l'utilisateur |
|---|-------|---------------------------|
| 0 | Attente Launcher | « Lance Launcher pour te connecter » + bouton « Ouvrir Launcher ». Bloquant tant qu'aucune session n'existe. |
| 0b | Session | Avatar + nom du profil, « Continuer » / « Changer de profil ». |
| 1 | Workflow — Étape 1 « Informations du projet » | Source du projet (MONDAY / MANUEL / ORGANIZER), projet Monday, format (22 formats codés en dur dans le HTML), sujet, initiales, nom généré. Bandeaux MULTICAM / SESSION / projet déjà backupé. |
| 2 | Étape 2 « Sélection des fichiers » | Bouton « Sélectionner fichiers » + liste, ou résumé du dossier MultiCam. |
| 3 | Étape 3 « Vérification » | Nom du projet, nombre de fichiers, taille, espace disponible SSD Perso / SSD Studio. |
| 4 | En cours | Progrès global, dossier et fichier en cours, Mo/s, ETA, temps écoulé, quatre blocs : COPIE, ENVOI GOFILE, COMPRESSION, TRANSFERT VERS LE NAS. |
| 5 | Terminé / Interrompu | « Workflow terminé » / « Workflow interrompu », RETOUR À L'ACCUEIL, QUITTER. |
| — | Batch, Historique, Paramètres | Queue de workflows ; historique des opérations ; réglages (SSD Perso, SSD Studio, NAS, extensions, Monday, Resend, compression, intégrité). |
| — | 10 modales | Espace disque (x2), quitter, NAS inaccessible, arrêt workflow, arrêt batch, erreur détaillée, notes de version, Gofile échoué, choix de profil. |

---

## 2. Ce qui manque au parcours (au regard des besoins actés)

1. **Aucune vérification des branchements avant de démarrer.** L'étape « Vérification » contrôle l'espace libre, pas la présence et l'identité des disques (bon disque profil ? bon disque studio ? T7 de quel studio ? NAS joignable ?). C'est le cœur des « 90 % de problèmes matériels ».
2. **Aucun contrôle du moteur de compression avant de démarrer.** HandBrake absent = compression décochée en silence au lancement (cause probable de l'incident du 26/11).
3. **Aucun récapitulatif « ce qui va se passer »** avant le clic : quelles destinations, compression oui/non, Gofile oui/non, NAS oui/non.
4. **Écran de fin non probant** : « Workflow terminé » ne dit pas, destination par destination, ce qui a été constaté.
5. **La source n'est pas qualifiée** : rien ne vérifie qu'un fichier source est complet et lisible (cas du PGM réduit à 5,5 s le 26/11).

---

## 3. Progression et suivi continu

- La barre globale est une **pondération fixe** (copie, Gofile 10 %, compression 30 %, ZIP 15 %, NAS 15 %), pas une mesure du travail réel.
- L'ETA est calculée sur la vitesse instantanée lissée, **sans étalon de durée historique**.
- La progression de HandBrake arrive mal en arrière-plan (piège documenté sur ROVER, juin 2026) : une compression peut paraître figée — piste sérieuse pour la « pause silencieuse » du 26/11.
- Rien ne distingue **« ça travaille, lentement »** de **« ça ne bouge plus »** : pas de signal de vie, pas d'alerte de blocage.

---

## 4. Messages

**Volume :** 92 toasts, 10 modales, un catalogue de 26 erreurs détaillées, 4 `confirm()` natifs.

| Constat | Détail |
|---------|--------|
| Catalogue d'erreurs largement inutilisé | 19 des 26 erreurs détaillées sont définies mais jamais déclenchées (dont `HANDBRAKE_NOT_FOUND`, `CHECKSUM_FAILED`, `SSD_PERSO_FULL`, `GOFILE_UPLOAD_FAILED`). |
| Codes hors norme Suite | Codes en toutes lettres (`NAS_TIMEOUT`…), pas de format `BKF-xxx`, pas de `docs/BACKUPFLOW_CODES.md`. |
| Messages techniques bruts | `Erreur: ${error.message}`, `Erreur inattendue: …`, `Partage trouvé mais erreur: …` — illisibles pour un profane. |
| Messages vagues | « Erreur lors du scan », « Erreur lors de la sauvegarde du profil » — ni cause ni remède. |
| Contexte faux | Modale NAS : « Vérifiez que le VPN est connecté » — au Studio, le NAS est sur le réseau local, sans VPN. |
| Ton incohérent | Vouvoiement (« Veuillez… », « Êtes-vous sûr… ») et tutoiement (« Lance Launcher… ») mélangés. |
| Accents manquants | « Batch termine », « HandBrake non installe », « Verifier l'integrite », « Extension deja presente »… |
| `confirm()` natifs | Vider la queue, effacer l'historique, supprimer / archiver un profil — interdit par la Design Reference. |
| Toasts pour l'essentiel | L'absence de HandBrake n'est signalée que par un toast éphémère au démarrage. |

---

## 5. Faux succès — règle de preuve (« une app ne ment pas sur ce qu'elle fait »)

Corrigés sur `main` (`bca26b2`) : NAS déclaré réussi sur intention, compression déclarée faite sur intention, notification de fin.

Restants :

1. **Option « Vérifier l'intégrité des fichiers (checksums) » : affichée, cochée par défaut, jamais appliquée.** Le code de vérification existe (`import.js`) mais aucun workflow ne l'appelle. Les copies ne sont jamais vérifiées. — *Le plus grave.*
2. Compression annoncée « terminée » (100 %) même quand elle n'a rien produit.
3. Envoi NAS sauté (dossier déjà présent) affiché « terminé » dans la progression et le journal.
4. Envoi NAS compté réussi même si des fichiers ont échoué pendant la copie (`uploadProjectFolder`).
5. Fin du workflow : `success: true`, `isPartial: false`, « traité avec succès » même si NAS ou Gofile ont échoué.
6. Pastilles Compression / NAS du batch peintes d'après ce qui était demandé.
7. MultiCam : succès sans lire le retour de l'upload ZIP.
8. Montage SMB : succès dès que la commande d'ouverture est lancée, sans constater le montage.
9. VPN : `success: true` alors que la connexion n'est pas établie.
10. Monday : « Backup terminé » écrit dès que les mutations Monday passent.

---

## 6. Conformité Suite

| Règle | État |
|-------|------|
| `tranquility-core.css` + CSP | Conforme |
| Zéro emoji | Conforme |
| Zéro monospace visible | Non conforme — bloc log Gofile et plusieurs styles (`SF Mono`, `Courier New`) |
| Zéro `alert()` / `confirm()` | Non conforme — 4 `confirm()` |
| Couleurs par variables | À auditer — 104 styles en ligne dans `index.html` |
| Codes `BKF-xxx` + catalogue | Absent |
| D1 / D5 — Launcher jamais requis | **Signal d'alarme** — sans session Launcher, l'app reste bloquée sur l'écran d'attente |
| Loi 1 — moteur pré-configuré | Non conforme — HandBrake à installer à part, compression désactivable en silence |
| Loi 2 — une seule source | À questionner — liste des 22 formats codée en dur dans le HTML |
| Loi 3 + règle de preuve | Non conforme — voir section 5 |

---

## 7. Ce que la V2 doit adresser (matière pour la fiche produit)

1. **Pré-vol** : vérifier branchements, disques, moteur, NAS avant le clic — et le montrer en clair.
2. **Moteur embarqué** : FFmpeg dans l'app (sous réserve du banc d'essai contre HandBrake Fast 1080p30).
3. **Preuve à chaque étape** : chaque action constatée (copie vérifiée, compression produite, NAS reçu, Gofile en ligne), trois états honnêtes : fait / pas fait (raison) / inconnu.
4. **Suivi continu** : progression mesurée, étalons de durée réels, signal de vie, alerte de blocage.
5. **Écran de fin probant** : bilan destination par destination.
6. **Messages** : catalogue `BKF-xxx`, français simple, cause + remède, ton unique, plus de `confirm()`.
7. **Questions à trancher** : dépendance Launcher (D1/D5) ; source unique des formats ; rôle exact du NAS (originaux / compressés).

*Suite : retour TERRAIN de Thomas, puis banc d'essai FFmpeg, puis fiche produit V2.*
