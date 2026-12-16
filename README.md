<div align="center">

<a href="https://guardiarev.space/"><img src="assets/og.png" alt="Guardia_Rev" width="760"></a>

<h1>Guardia_Rev</h1>

<p><b>Le site de révision des partiels de la promo GCS1 de Guardia Cybersecurity School.</b><br>
Des cours clairs, des QCM corrigés, des cartes de mémorisation, un vrai planning de révision, un Labo DevSecOps et l'agenda de la promo, au même endroit.</p>

<p>
<a href="https://guardiarev.space/"><img src="https://img.shields.io/badge/Ouvrir_le_site-e0002f?style=flat-square&logo=githubpages&logoColor=white" alt="Ouvrir le site"></a>
<img src="https://img.shields.io/badge/version-9.16.0-ff003d?style=flat-square" alt="Version 9.16.0">
<img src="https://img.shields.io/badge/acc%C3%A8s-%40guardiaschool.fr-070707?style=flat-square" alt="Accès réservé aux adresses @guardiaschool.fr">
<img src="https://img.shields.io/badge/site-non_officiel-555555?style=flat-square" alt="Site non officiel">
<img src="https://img.shields.io/badge/licence-MIT_%2B_CC_BY--NC--SA_4.0-555555?style=flat-square" alt="Licence MIT et CC BY-NC-SA 4.0">
</p>

<sub>Réalisé par <b>Titan_gp1</b> · collaborateur : <b>Raphaël</b> (rbaude), auteur de DEVLAB et du Labo DevSecOps</sub>

</div>

## Sommaire

- [En bref](#en-bref)
- [Ce qu'on y trouve](#ce-quon-y-trouve)
- [Les matières](#les-matières)
- [Fonctionnalités](#fonctionnalités)
- [Comment ça marche](#comment-ça-marche)
- [Sécurité et vie privée](#sécurité-et-vie-privée)
- [Apparence](#apparence)
- [Fusion avec DEVLAB](#fusion-avec-devlab)
- [Nouveautés](#nouveautés)
- [Pour les développeurs](#pour-les-développeurs)
- [Collaborateurs](#collaborateurs)
- [Crédits](#crédits)

## En bref

- **C'est quoi ?** Un site web pour réviser les premiers partiels de 1re année (GCS1) à Guardia : réseaux, supervision, cybersécurité, programmation, web, gestion d'incident, anglais, JavaScript, et programmation sécurisée en C avec l'IA.
- **Pour qui ?** Les étudiants de la promo. Il faut un compte avec son adresse **@guardiaschool.fr** (email et mot de passe, ou connexion Google de l'école).
- **Comment ça marche ?** On lit le cours d'une matière, on vérifie avec le QCM, on mémorise avec les cartes, puis on s'entraîne sur des exercices et des partiels blancs. Le planning de révision organise tout ça jour par jour jusqu'aux partiels, et le Labo DevSecOps, à part, permet de pratiquer SQL et API avec des exercices corrigés automatiquement. Chaque matière avance par étapes : on commence par les bases, et les notions difficiles s'ouvrent ensuite.
- **Rien à installer** : tout se passe dans le navigateur, sur ordinateur comme sur téléphone, à l'adresse <https://guardiarev.space/>. La progression suit l'étudiant d'un appareil à l'autre.

## Ce qu'on y trouve

| | |
|:--|:--|
| **Cours** | Une fiche par matière, découpée en sections à cocher une fois lues. |
| **QCM corrigés** | Questions mélangées, explication à chaque réponse, « Refaire mes erreurs ». Certaines sont de type examen. |
| **Cartes** | Une question au recto, la réponse au verso, revues au bon moment (répétition espacée). |
| **Exercices** | Exercices type partiel avec corrigé, dont des sujets type examen. |
| **Labo DevSecOps** | Un espace **à part**, qui ne se mélange pas aux matières. Onglet **Exercices** : 8 exercices et 33 tâches **corrigés automatiquement** (SQL exécuté dans le navigateur sur une base GameShelf d'exemple, requête comparée au résultat attendu, UPDATE/DELETE sans WHERE détecté, injection SQL démontrée ; vraies requêtes vers PokéAPI et CatFacts ; méthodes et codes HTTP ; API bancaire ; réponse JSON de sa propre route Flask). Puis six outils pour pratiquer librement : **SQL** (éditeur, base GameShelf ou vide, structure des tables, export `.sqlite`), **Schémas SQL** (une requête exécutée étape par étape FROM → WHERE → ORDER BY → LIMIT → SELECT, JOIN contre LEFT JOIN, concaténation contre requête paramétrée), **client d'API** (GET, POST, PUT, PATCH, DELETE, paramètres, en-têtes, Bearer, corps JSON, historique, code curl / Python / JavaScript généré), **explorateur JSON** (arbre cliquable, chemins JavaScript et Python), **monitoring** (disponibilité et temps de réponse de vraies API) et **journal de l'IA** (exigé par le projet UE3-3, exportable en Markdown). |
| **Partiel blanc** | Questions de plusieurs matières, chronométrées, avec un score par matière. Plus six **sujets type examen** en copie complète (QCM, exercices, études de cas, dissertation, rédaction d'anglais) : chronomètre, copie à rendre, corrigé détaillé et note sur 20. |
| **Entraînements** | Générateurs sans fin : sous-réseaux, ports, modèle OSI, commandes Linux, Git, Windows et Docker. |
| **Planning de révision** | Un emploi du temps jusqu'aux partiels, calé sur **le temps de chacun** : durée choisie pour les jours de cours et pour les jours sans cours (week-ends, vacances), jours de repos chaque semaine ou ponctuels, priorité par matière (exclue, normale, prioritaire). Chaque tâche a une durée estimée (section, QCM d'étape, exercice, cartes, QCM, partiel blanc), et le planning dit si **tout tient dans le temps disponible**, ou combien il manque. **Calendrier** jour par jour (matières en couleur, durée, repos, sprint, partiels) ; chaque matière revient en **révision éclair à J+3 et J+7** ; **sprint final** (partiels blancs, erreurs, matières faibles) puis veille légère. Il suit ce qui est fait : les tâches du jour se cochent toutes seules (ou à la main) et le reste se recalcule. **Export `.ics`** pour l'ajouter à son agenda. |
| **Agenda** | Cours, langues, vacances et partiels de la promo, en liste ou en calendrier mensuel, plus un encadré « Infos pratiques » : rendus Root-Me et engagement étudiant, dates de l'année, barèmes et règles d'assiduité. |
| **Fichiers de cours** | Explorateur façon gestionnaire de fichiers, avec l'essentiel seulement : supports des intervenants, cahiers des charges, consignes et guides de projet, code. **Lecteur intégré** : les PDF, le code et les images se lisent dans le site, sans rien télécharger. Documents anonymisés (noms d'étudiants et coordonnées personnelles retirés). |
| **Fiabilité** | D'où vient chaque cours, question et exercice : supports des intervenants, sujets type examen, références officielles (ANSSI, CNIL…). Accessible sans compte, depuis la page de connexion. |
| **Jeu** | XP, niveaux, badges, classement de la promo et défis entre étudiants sur les mêmes questions. Les comptes de l'équipe pédagogique portent un badge « Pédagogie » et restent hors du classement. |

## Les matières

| Matière | Sections de cours | QCM | Cartes | Exercices |
|:--|--:|--:|--:|--:|
| Introduction ISR | 14 | 55 | 52 | 9 |
| Administration, sécurisation & supervision ISR | 12 | 44 | 44 | 9 |
| Fondamentaux de la cybersécurité | 9 | 20 | 29 | 2 |
| Programmation & DevSecOps | 15 | 58 | 60 | 7 |
| HTML & CSS | 7 | 24 | 25 | 2 |
| Analyse de menace & gestion d'incident | 14 | 40 | 47 | 5 |
| Anglais cyber | 5 | 23 | 37 | 2 |
| JavaScript & API | 28 | 94 | 84 | 25 |
| Programmation sécurisée, C & IA | 12 | 36 | 35 | 6 |
| **Total** | **116** | **394** | **413** | **67** |

Chaque matière est découpée en trois **étapes** : **Bases**, **Intermédiaire** et **Avancé**. L'étape suivante s'ouvre quand toutes les sections de l'étape en cours sont lues et que son QCM est réussi à 60 %. Le partiel blanc, les défis et les cartes restent ouverts à tout moment.

## Fonctionnalités

| Fonction | Détail |
|:--|:--|
| **Tableau de bord** | Accueil personnalisé (« Bonjour, prêt à réviser ? ») avec le nombre de jours avant les partiels, les chiffres clés, « À faire maintenant », la reprise du cours en cours, les **nouveautés du site**, ses matières avec leur progression, sa série de jours et le top 3 du classement. |
| **XP et badges** | +10 XP par bonne réponse, +3 par carte, +15 par section lue, +40 par exercice ; niveaux de « Script kiddie » à « RSSI » ; 13 badges. |
| **Défis** | Deux étudiants jouent les mêmes 10 questions : le meilleur score gagne, le temps départage. |
| **Compte Pédagogie** | Un compte de l'équipe pédagogique a accès à tout, comme un étudiant (cours, QCM, XP, défis), mais il porte le badge « Pédagogie » et n'apparaît pas dans le classement ni dans le nombre d'inscrits. |
| **Recherche** | <kbd>Ctrl</kbd> + <kbd>K</kbd> ou <kbd>/</kbd> : cours, cartes, questions et exercices. |
| **Clavier** | <kbd>A</kbd>–<kbd>D</kbd> pour répondre, <kbd>Entrée</kbd> pour valider, <kbd>Espace</kbd> pour retourner une carte. |
| **Accessibilité** | Thème sombre ou clair, contrastes vérifiés sur toutes les pages, navigation au clavier, animations réduites si le système le demande. |
| **Mobile** | Barre de navigation en bas de l'écran et menu plein écran. |

## Apparence

- **Thème sombre par défaut** : fond noir qui tire vers le lie-de-vin, **rouge** pour tout ce qu'on clique (boutons, menu, repères) et **or** pour la progression (XP, niveaux, barres de maîtrise, série).
- **Thème clair** (bouton soleil en haut à gauche, choix retenu) : fond beige, cartes blanches ; l'accueil passe aussi en clair.
- **Accueil** : grand bandeau avec la mention « GCS1 · Site révisions », puis les chiffres clés et les matières.
- **Navigation** : barre flottante toujours visible en haut, menu plein écran qui tient sur un écran 1920×1080 sans défiler.
- **Cours** : une carte par section, des blocs de code sombres et lisibles, un sommaire à gauche qui montre les sections lues et celles encore verrouillées.
- **Pensé pour les écrans larges** (1920×1080) comme pour le téléphone, sans effet lourd qui ralentirait le défilement.

## Comment ça marche

**Le parcours d'une matière** : on avance par étapes, et chaque étape s'ouvre quand la précédente est acquise.

```mermaid
flowchart LR
    A["Lire les sections<br/>de l'étape"] --> B{"QCM de l'étape<br/>≥ 60 % ?"}
    B -- non --> A
    B -- oui --> C["Étape suivante<br/>Bases → Intermédiaire → Avancé"]
    C --> D["Exercices<br/>et cartes"]
    D --> E["Partiel blanc<br/>chronométré"]
```

**Le planning de révision** recalcule le programme à chaque visite, à partir de ce qu'il reste et du temps de chacun :

```mermaid
flowchart LR
    R["Travail restant<br/>sections, QCM, exercices, cartes"] --> P["Planning<br/>jour par jour"]
    T["Temps par jour<br/>jours de repos, priorités"] --> P
    P --> J["Tâches du jour"]
    J -->|cochées en révisant| R
    P --> X["Calendrier<br/>et export .ics"]
```

**L'architecture** : un site statique, sans serveur à maintenir.

```mermaid
flowchart LR
    N["Navigateur"] --> G["GitHub Pages<br/>pages HTML, app.js, données des cours"]
    N <-->|compte et progression| F[("Firebase<br/>Auth + Firestore")]
    N --> L["Labo DevSecOps<br/>SQLite dans le navigateur (sql.js)"]
    L -.->|à la demande| A["API publiques<br/>PokéAPI, CatFacts, JSONPlaceholder"]
```

## Sécurité et vie privée

- **Rien d'autre que le site et Firebase n'est chargé** : pas d'analytics, pas de publicité, pas de traceur, polices et sql.js hébergés sur le site (`assets/fonts/`, `assets/vendor/`). Seule exception, à la demande : un clic dans le Labo interroge PokéAPI, CatFacts ou JSONPlaceholder (et charge le sprite depuis raw.githubusercontent.com).
- **Politique de sécurité du contenu (CSP)** sur toutes les pages : seuls le site et Firebase (Google) peuvent fournir des scripts, aucun plugin, aucun formulaire vers un autre site. Le seul script en ligne est autorisé par son empreinte SHA-256. `'wasm-unsafe-eval'` autorise uniquement la compilation du WebAssembly de SQLite (pas d'`eval` JavaScript), et les connexions sortantes sont limitées à Firebase, PokéAPI, CatFacts et JSONPlaceholder.
- **Labo cloisonné** : le SQL s'exécute sur une base en mémoire ; les appels d'API n'acceptent que les adresses `https` des trois API prévues, sans cookie ni référent ; un jeton Bearer n'est jamais enregistré ni recopié dans le code généré ; les résultats sont échappés avant affichage ; les chemins JSON sont lus sans `eval`.
- **Protection contre l'intégration** du site dans une page tierce (clickjacking) et `referrer` limité à l'origine.
- **Pas d'indexation** : `robots.txt` interdit tout, et chaque page porte `noindex, nofollow, noarchive`.
- **Base de données** : règles Firestore qui n'ouvrent l'accès qu'aux comptes `@guardiaschool.fr` vérifiés, progression et défis privés, tout le reste refusé par défaut. Seuls les comptes prévus peuvent porter le badge « Pédagogie ».
- **Adresses jamais publiées en clair** : les comptes interdits et les comptes Pédagogie sont repérés par l'empreinte SHA-256 de leur email.
- **Seule page ouverte sans compte** : la page Fiabilité, pour que chacun puisse voir d'où vient le contenu. Tout le reste demande une connexion.
- **Signaler une faille** : [`/.well-known/security.txt`](https://guardiarev.space/.well-known/security.txt).
- **Pages légales** : [mentions légales](https://guardiarev.space/mentions-legales.html), [politique de confidentialité](https://guardiarev.space/confidentialite.html), [conditions d'utilisation](https://guardiarev.space/cgu.html), acceptées à l'inscription. Pas de bandeau cookies : le site n'utilise que le stockage strictement nécessaire.

## Fusion avec DEVLAB

**DEVLAB** est le laboratoire DevSecOps conçu par **Raphaël** (rbaude@guardiaschool.fr), étudiant GCS1 : une application Flask + React qu'on lance avec Docker. Ses fonctionnalités ont été **réécrites dans Guardia_Rev**, pour qu'elles marchent en ligne, sans rien installer, et sans quitter le site. Tout est regroupé dans la page **Labo DevSecOps**, à part du reste du site :

| Dans DEVLAB | Dans Guardia_Rev |
|:--|:--|
| Labs des exercices (CatFacts, PokéAPI, routes Flask, quiz CRUD) | Onglet **Exercices** du Labo |
| Laboratoire SQL (SQLite en WebAssembly) | Exercices SQL de l'onglet **Exercices** + onglet **SQL** |
| Schémas interactifs (requête pas à pas, jointure, concaténer ou paramétrer) | Onglet **Schémas SQL** |
| API Playground | Onglet **Client d'API** |
| JSON Explorer | Onglet **JSON** |
| Monitoring | Onglet **Monitoring** |
| Journal d'utilisation de l'IA | Onglet **Journal de l'IA** |
| XP, badges et progression | Le système d'XP et de progression du site |

Tout tourne dans le navigateur : SQLite grâce à [sql.js](https://github.com/sql-js/sql.js) (licence MIT, hébergé dans `assets/vendor/sqljs/`), et les requêtes partent directement vers PokéAPI, CatFacts et JSONPlaceholder. Les fonctionnalités sont reprises avec l'accord de Raphaël.

## Nouveautés

| Version | Ce qui a changé |
|:--|:--|
| **9.16** | Cours « GitHub Actions » en JavaScript & API (pipeline CI/CD, fail fast et shift left, workflow YAML, Gitleaks, Flake8, Bandit, pip-audit, Trivy, build durci, ZAP, supply chain) : 4 sections, 15 QCM, 13 cartes, 6 exercices corrigés, et le support dans les fichiers de cours. README : schémas du parcours, du planning et de l'architecture. |
| **9.15** | **Planning de révision refait** : temps par jour (jours de cours, jours sans cours), jours de repos, priorités par matière, durée estimée de chaque tâche et verdict « ça passe / il manque X h », calendrier cliquable, révisions éclair à J+3 et J+7, sprint final et veille, tâches cochées automatiquement ou à la main, export `.ics`. **Labo à part** : les 8 exercices corrigés automatiquement quittent la matière JavaScript & API pour un onglet **Exercices** du Labo DevSecOps (liste, consigne propre, lien direct `labo.html?outil=exos&ex=N`) ; plus de bandeau ni d'encart du Labo dans les matières, dont les exercices redeviennent des exercices classiques (brouillon et corrigé). |
| **9.14** | **Fusion avec DEVLAB**, le laboratoire de Raphaël (rbaude@guardiaschool.fr), réécrit dans le site : nouvelle page **Labo DevSecOps** (SQL dans le navigateur, schémas SQL pas à pas, client d'API avec code généré, explorateur JSON, monitoring, journal de l'IA) et **8 exercices interactifs** en JavaScript & API (33 tâches corrigées automatiquement et comptées dans la progression). SQLite via sql.js (MIT) hébergé sur le site ; CSP et politique de confidentialité mises à jour. |
| **9.13** | Cours « Docker » en JavaScript & API (conteneur et image, Dockerfile, volumes, Docker Compose) : 4 sections, 16 QCM, 14 cartes, les 6 exercices du cours corrigés. Support Docker et cahier des charges UE3-3 (coordonnées de l'intervenant masquées) dans les fichiers de cours. |
| **9.12** | Le planning remplace « Révisions du jour » (cartes à revoir et erreurs intégrées à la journée) et s'adapte à la progression réelle : tâches cochées automatiquement, matières terminées retirées, jours suivants recalculés. |
| **9.11** | Planning de révision : programme jour par jour selon les jours restants avant les partiels (date de l'agenda ou du profil), adapté à la progression de chaque matière, avec journées à cocher. |
| **9.10.1** | Nouvelle version du support « Backend et BDD » (61 diapositives) : modèles officiels de l'exercice 1 (config.py, get_db) et du formulaire de l'exercice 7 ajoutés au cours et aux corrigés. |
| **9.10** | Cours « Backend et base de données » en JavaScript & API (Flask, CRUD, SQLite, MySQL, SQL) : 6 sections, 16 QCM, 15 cartes, 5 exercices, et le support dans les fichiers de cours. Cartes du partiel blanc réalignées. |
| **9.9** | Partiel blanc : six sujets type examen en copie complète avec corrigé et note sur 20 (Arduino et RFID, cryptographie, sécurité OT, gestion de crise, pentest, anglais). |
| **9.8** | Nouvelle catégorie « Fichiers de cours » : 31 fichiers essentiels dans un explorateur avec lecteur intégré (PDF, code, images), après anonymisation ; section « Nouveautés » sur l'accueil. |
| **9.7** | Compte « Pédagogie » : badge, hors classement, accès complet comme un étudiant. |
| **9.6.1** | Les questions tirées d'examens portent désormais le badge « Type examen » (contenu inchangé) ; page Fiabilité accessible sans compte depuis la page de connexion. |
| **9.6** | Sécurité : CSP, polices hébergées sur le site, anti-intégration, robots.txt, security.txt ; pages mentions légales, confidentialité et CGU ; logo de l'école retiré. |
| **9.5** | Nouvelle matière « Programmation sécurisée, C & IA » (UE3-3), ajouts tirés du Classroom en ISR, supervision, analyse de menace et DevSecOps, encadré « Infos pratiques » dans l'agenda, nouvelles sources sur la page Fiabilité. |
| **9.4** | Défilement plus fluide (plus de flous calculés en direct), cours plus lisibles en sombre, contrastes corrigés sur toutes les pages. |
| **9.3** | Menu plein écran compact, accueil clair en thème clair, barre du haut fixe. |
| **9.2** | Thème rouge et or, accueil allégé, affichage optimisé pour 1920×1080. |
| **9.0** | Nouveau thème : fond noir, barre flottante, boutons pilule, cartes arrondies. |
| **8.1** | Page Fiabilité (sources de chaque contenu). |
| **8.0** | Étapes d'apprentissage Bases, Intermédiaire, Avancé et JavaScript pour débutants. |

## Pour les développeurs

<details>
<summary><b>Lancer le site sur son ordinateur</b></summary>
<br>

```bash
python -m http.server 8000
```

Puis ouvrir <http://localhost:8000>. Pour tester sans Firebase : <http://localhost:8000/?local> (les comptes sont gardés dans le navigateur, uniquement sur localhost). Le site s'ouvre en thème sombre ; le bouton soleil passe en clair.

</details>

<details>
<summary><b>Organisation du code</b></summary>
<br>

```text
Guardia_Rev/
├── index.html … profil.html   une page HTML par écran (générées par tools/build_pages.py)
├── mentions-legales.html, confidentialite.html, cgu.html   pages légales statiques (générées)
├── robots.txt, .well-known/security.txt
├── fichiers/                   fichiers de cours anonymisés, rangés par matière (index généré dans assets/data/fichiers.js)
├── assets/
│   ├── app.js                  code commun : connexion, navigation, cours, QCM, cartes, défis, agenda
│   ├── config.js               configuration Firebase, adresses interdites et comptes Pédagogie
│   ├── style.css               mise en page et composants de base
│   ├── theme.css, studio.css   couches de mise en page (menu plein écran, agenda, étapes)
│   ├── vitrine.css             thème actuel, chargé en dernier : couleurs, accueil, cartes, thèmes clair et sombre
│   ├── motion.js               apparition douce des blocs sous l'écran au défilement
│   ├── fonts.css, fonts/       polices hébergées sur le site (Rethink Sans, JetBrains Mono)
│   ├── logo.svg, icon-*.png    icônes du site
│   ├── vendor/sqljs/           sql.js 1.17.0 (SQLite en WebAssembly, licence MIT) pour le Labo
│   └── data/                   un fichier par matière, plus levels.js (étapes), sources.js (fiabilité), agenda.js, infos.js (infos pratiques), sujets.js (sujets type examen), labs.js (exercices et base GameShelf du Labo)
├── firebase/firestore.rules    règles de sécurité de la base
└── tools/
    ├── build_pages.py          régénère les pages HTML, la CSP, robots.txt et security.txt
    ├── legal.py                texte des pages légales
    ├── agenda.py               met à jour l'agenda depuis l'iCal de l'école
    └── og.html                 source de l'image d'aperçu (assets/og.png)
```

</details>

<details>
<summary><b>Ajouter ou modifier du contenu</b></summary>
<br>

- **Cours, QCM, cartes, exercices** : éditer le fichier de la matière dans `assets/data/`. Ajouter les nouveaux éléments **à la fin** des listes, car la progression des étudiants est liée à leur position. Pour plusieurs bonnes réponses : `a:[0,2]`.
- **Étape d'une section ou d'un exercice** : un chiffre (1, 2 ou 3) dans `assets/data/levels.js`. Une question de QCM peut porter `lv:1`, `lv:2` ou `lv:3` ; sinon son étape est calculée (sujets type examen et réponses multiples = Avancé).
- **Sources** : `assets/data/sources.js`, affichées sur la page Fiabilité.
- **Nouveautés de l'accueil** : tableau `NEWS` en haut de `pageHome` dans `assets/app.js` (les trois premières sont affichées).
- **Fichiers de cours** : de préférence en PDF (lisible dans le lecteur intégré). Déposer le fichier **anonymisé** (aucun nom d'étudiant, aucune coordonnée personnelle, métadonnées retirées) dans `fichiers/<matière>/`, puis lancer `python tools/build_pages.py` pour régénérer l'index. Garder des chemins courts.
- **Nouvelle page ou nouvelle version** : modifier `tools/build_pages.py` (et `VERSION` dans `assets/app.js`) puis lancer `python tools/build_pages.py`.
- **Apparence** : tout se règle dans `assets/vitrine.css` (couleurs en haut du fichier : `--red`, `--gold`, `--wine`).

</details>

<details>
<summary><b>Agenda</b></summary>
<br>

`assets/data/agenda.js` est généré par `python tools/agenda.py` depuis l'agenda iCal de l'école. Le lien iCal contient un **jeton personnel** : il n'est jamais commité. Le script le lit dans la variable d'environnement `AGENDA_URL` ou dans `tools/.agenda-url` (ignoré par Git). Seuls la date, les horaires, l'intitulé et la salle sont publiés.

</details>

<details>
<summary><b>Firebase (comptes et base de données)</b></summary>
<br>

1. *Authentication → Sign-in method* : activer **E-mail/Mot de passe**, **Lien envoyé par e-mail** et **Google**. Les comptes Google ouvrent une fois un lien reçu par mail avant d'accéder au site.
2. *Authentication → Paramètres → Domaines autorisés* : garder `guardiarev.space` (et `localhost` seulement pour développer).
3. *Authentication → Modèles* : nom d'expéditeur `Guardia_Rev`, objet en français. Le corps des emails n'est pas modifiable sur l'offre gratuite ; `firebase/email-verification.html` est prêt pour le jour où un SMTP personnel sera configuré.
4. *Firestore → Règles* : coller `firebase/firestore.rules`, puis **Publier**. À refaire après chaque modification du fichier.
5. Adresses interdites : leurs empreintes SHA-256 (email en minuscules) vont dans `blocked` de `assets/config.js` **et** dans `banned()` de `firebase/firestore.rules`. Les deux listes doivent rester identiques. Elles sont vides aujourd'hui.
6. Comptes Pédagogie : même principe, empreintes dans `staff` de `assets/config.js` **et** dans `staff()` de `firebase/firestore.rules`, puis republier les règles.

**Sécurité.** La configuration Web de Firebase est publique par conception : la protection vient des règles. La base n'accepte que les comptes `@guardiaschool.fr` vérifiés. La progression est privée ; le profil public (pseudo, photo, XP, badges) n'est visible que des étudiants connectés. Les XP ne peuvent que monter, de 3000 au plus par écriture, et un défi n'est lisible que par ses deux joueurs. Le badge « Pédagogie » ne peut être posé que par les adresses de `staff()`. Les XP étant calculés dans le navigateur, les règles limitent la triche sans la rendre impossible.

</details>

## Collaborateurs

| Qui | GitHub | Rôle |
|:--|:--|:--|
| **Tristan** (Titan_gp1) | Titangp1 | Créateur et mainteneur du site : cours, QCM, cartes, exercices, partiels blancs, planning, agenda, fichiers de cours, design et sécurité. |
| **Raphaël** (rbaude@guardiaschool.fr) | rbaude-a11y | Collaborateur : auteur de **DEVLAB**, dont vient le Labo DevSecOps (exercices, SQL, schémas, client d'API, JSON, monitoring, journal de l'IA). |

## Crédits

Site d'étudiant, **non officiel** : en cas de doute, le support et la parole de l'intervenant font foi. Les sources de chaque contenu sont listées sur la page [Fiabilité](https://guardiarev.space/fiabilite.html).

**Licence** ([LICENSE](LICENSE)) : le **code** est sous licence **MIT** ; le **contenu de révision** (cours, cartes, QCM, exercices) est sous licence **[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr)** (citer la source, pas d'usage commercial, partage dans les mêmes conditions). Les documents de l'école restent la propriété de leurs auteurs : les fichiers du dossier `fichiers/` ne sont pas couverts par la licence du site.

**Collaboration** : Labo DevSecOps et ses exercices d'après DEVLAB, conçu par Raphaël (rbaude@guardiaschool.fr), collaborateur du dépôt. SQLite dans le navigateur : [sql.js](https://github.com/sql-js/sql.js) (licence MIT, `assets/vendor/sqljs/LICENSE`).

Icônes [Lucide](https://lucide.dev) (licence ISC). Polices Rethink Sans et JetBrains Mono (SIL Open Font License), hébergées sur le site.

<div align="center"><sub>Guardia_Rev · v9.16.0 · Titan_gp1</sub></div>
