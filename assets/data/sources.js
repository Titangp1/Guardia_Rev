/* Guardia_Rev · sources affichées sur la page Fiabilité (fiabilite.html).
   k : cours (support d'un intervenant), examen (sujet type examen), projet (consignes de projet),
       ressource (partagée par la promo), synthese (rédigé pour Guardia_Rev).
   u : lien (facultatif). Les questions et exercices marqués « Type examen »
   sont comptés automatiquement à partir des fichiers de matières.
   Pour ajouter une source : ajouter une ligne dans la matière concernée. */
window.GR=window.GR||{subjects:[]};
GR.sources={
  maj:'2026-11-30',
  matieres:{
    isr:[
      {k:'examen',t:'Sujets type examen (QCM) et exercices type'},
      {k:'projet',t:'Attendus du projet ISR transmis par la pédagogie (21 octobre 2026) : 5 VM, zones CLT/ADM/DMZ, dossier technique, soutenance'},
      {k:'ressource',t:'Vidéo : installation et configuration de base d\'OPNsense sur VirtualBox (étudiant de B2)',u:'https://www.youtube.com/watch?v=GYidH6gXwRY'},
      {k:'ressource',t:'Guide pas à pas des 5 VM partagé par Titan_gp1 (rédigé avec l\'aide d\'une IA)',u:'https://drive.google.com/drive/folders/1uV6HnY8Sf2QPugjZ3VC-soljCJqFlBCA?usp=sharing'},
      {k:'synthese',t:'Cours (OSI, IPv4, sous-réseaux, DHCP/DNS, AD, DMZ, proxy) rédigés pour Guardia_Rev'},
      {k:'cours',t:'Support de cours « Initiation au réseau d\'entreprise » (GUARDIA_B1, intervenant Damien Cifelli) : OSI et TCP/IP, ET logique, DNS/DHCP, AD, zones et VLAN, virtualisation, supervision (Classroom GCS1 2026-2027)'},
      {k:'projet',t:'Cahier des charges UE2-1 « Techniques d\'administration & supervision ISR » : travaux préparatoires, objectifs, grille avec examen à 50 % (Classroom GCS1 2026-2027)'}
    ],
    supervision:[
      {k:'examen',t:'Sujets type examen (questions ouvertes et épreuve « Sécurisation ISR ») et exercices type'},
      {k:'synthese',t:'Cours (OPNsense, PowerShell AD, GPO, Kerberos, Squid, Wazuh, Centreon, Suricata) rédigés pour Guardia_Rev'},
      {k:'cours',t:'Support GUARDIA_B1, partie supervision : importance de la supervision, SLA, présentation de Centreon (Classroom GCS1 2026-2027)'},
      {k:'projet',t:'Cahier des charges UE2-1 : IA appliquée à la supervision (détection d\'anomalies), SIEM avec modules IA, assistant IA pour les règles firewall (Classroom GCS1 2026-2027)'},
      {k:'projet',t:'Cahier des charges UE2-2 « Techniques de sécurisation ISR et automatisation » : Wazuh, proxy SSL, faux positifs et faux négatifs, règles de détection assistées par IA (Classroom GCS1 2026-2027)'}
    ],
    fondamentaux:[
      {k:'synthese',t:'Cours transversal (DIC, risque, cryptographie, PKI, attaques, OWASP, MITRE, hygiène) rédigé pour Guardia_Rev'}
    ],
    devsecops:[
      {k:'cours',t:'Cahier des charges « UE3-1 Introduction à la programmation & DevSecOps », GCS1 2026-2027, intervenant Yamine Baghdadi'},
      {k:'cours',t:'Corrections des exercices Python du cours (jeu de rôle : squelette, golem, inventaire)'},
      {k:'ressource',t:'Récapitulatif de création du venv selon le système, partagé sur le Discord de la promo'},
      {k:'synthese',t:'Cours (Python, HTTP, JSON, Git, Linux, tests, Docker, CI/CD) rédigés pour Guardia_Rev'},
      {k:'projet',t:'Cahier des charges UE3-2 « Automatisation du développement sécurisé (web full stack) » : roadmap DEV / OPS / CI-CD, définitions, sécurité minimale, grille (Classroom GCS1 2026-2027)'}
    ],
    web:[
      {k:'synthese',t:'Cours HTML & CSS (structure, sémantique, formulaires, sélecteurs, box model, flexbox) rédigé pour Guardia_Rev'}
    ],
    incident:[
      {k:'cours',t:'Séance 1 : comprendre et qualifier une menace cyber (Notion du cours)',u:'https://tall-carp-eae.notion.site/S-ance-1-Comprendre-et-qualifier-une-menace-cyber-3eff9484baa2805d9b3cfb54f013d2ae'},
      {k:'projet',t:'Mission ORION S1 : première qualification (pièces 1 à 6, grille V1)',u:'https://tall-carp-eae.notion.site/Mission-ORION-3eff9484baa280bab6dbdb85eaa57fbc'},
      {k:'projet',t:'Mission ORION V2 : approfondir et défendre son analyse (pièces 7 à 9)',u:'https://tall-carp-eae.notion.site/Mission-ORION-Approfondir-et-d-fendre-votre-analyse-3f0f9484baa28040a096ecc9a2799f03'},
      {k:'cours',t:'Séance 2 : analyser et vérifier quand l\'IA entre dans la chaîne d\'attaque',u:'https://tall-carp-eae.notion.site/S-ance-2-Analyser-et-v-rifier-quand-l-IA-entre-dans-la-cha-ne-d-attaque-3f1f9484baa2804589d0ef72e8908eed'},
      {k:'projet',t:'Mission ORION S2 1/2 : décider quand l\'IA brouille l\'analyse (pièces 10 à 12)',u:'https://tall-carp-eae.notion.site/Mission-ORION-S2-1-2-D-cider-quand-l-IA-brouille-l-analyse-3f1f9484baa280b8808ce2a456132aa2'},
      {k:'projet',t:'Mission ORION S2 2/2 : nouvelles informations et briefing (pièces 13 et 14)',u:'https://tall-carp-eae.notion.site/Mission-ORION-S2-2-2-Nouvelles-informations-et-pr-paration-du-briefing-3f1f9484baa280d8bb47cb3155deeff9'},
      {k:'cours',t:'Séance 3 : décider, prioriser et préparer le briefing final',u:'https://tall-carp-eae.notion.site/S-ance-3-D-cider-prioriser-et-pr-parer-le-briefing-final-3f3f9484baa280b0b88ffc341db42fbf'},
      {k:'projet',t:'Préparer la soutenance finale ORION',u:'https://tall-carp-eae.notion.site/Mission-ORION-Pr-parer-la-soutenance-finale-de-vendredi-3f2f9484baa280cf9c02c71a790f0667'},
      {k:'projet',t:'Cahier des charges UE1-1 « Compréhension des enjeux de la cybersécurité en lien avec le développement de l\'IA » : travaux préparatoires, vocabulaire, LLM outil d\'analyse, grille avec examen à 50 % (Classroom GCS1 2026-2027)'}
    ],
    anglais:[
      {k:'synthese',t:'Vocabulaire cyber, grammaire et méthodes (email, rapport, présentation) rédigés pour Guardia_Rev'}
    ],
    js:[
      {k:'cours',t:'Support « 3 - JS et API » (43 diapositives), intervenant Yamine Baghdadi : API, requests, JavaScript, DOM, fetch, exercices'},
      {k:'cours',t:'Énoncés d\'exercices du support : CatFacts, PokéAPI, PokéTCG, TMDB, Banque, Todolist sécurisée (JWT)'},
      {k:'synthese',t:'Leçons « zéro prérequis » et mini-exercices de l\'étape Bases rédigés pour Guardia_Rev'},
      {k:'cours',t:'Support « 4 - Backend et BDD (SQL) » (61 diapositives, version du 3 décembre 2026 avec les modèles des exercices 1 et 7) : Flask, CRUD et codes HTTP, SQLite et MySQL, SQL, projet bibliothèque de jeux vidéo et ses 11 exercices'},
      {k:'cours',t:'Support « 5 - GitHub Actions » (55 diapositives), intervenant Yamine Baghdadi : pipeline CI/CD, fail fast et shift left, workflow YAML, Gitleaks, Flake8, Bandit, pip-audit et Dependabot, Trivy, build durci, OWASP ZAP, supply chain, token fine-grained et 5 exercices'},
      {k:'cours',t:'Support « 5 - Docker » (25 diapositives), intervenant Yamine Baghdadi : conteneur et image, VM et conteneur, Dockerfile, commandes essentielles, volumes, Docker Compose, bonnes pratiques et 6 exercices'}
    ],
    secure:[
      {k:'projet',t:'Cahier des charges UE3-3 « Programmation algorithmique sécurisée intégrant l\'IA » (publié le 30 novembre 2026, intervenant Yamine Baghdadi) : thèmes, IA, C et mémoire, roadmap, livrables, grille (Classroom GCS1 2026-2027)'},
      {k:'synthese',t:'Cours sur la validation des entrées, les secrets, les sessions, l\'OWASP Top 10, le C (pointeurs, malloc/free, dépassement de tampon) et l\'IA, rédigés pour Guardia_Rev à partir de ce cahier des charges'}
    ]
  },
  /* Références externes citées dans les cours. */
  references:[
    {t:'ANSSI — Synthèse de la menace sur l\'IA générative face aux attaques informatiques',u:'https://cyber.gouv.fr/actualites/synthese-de-la-menace-sur-lia-generative-face-aux-attaques-informatiques/',m:['incident']},
    {t:'ANSSI — Intelligence artificielle et cybersécurité',u:'https://cyber.gouv.fr/enjeux-technologiques/intelligence-artificielle/',m:['incident']},
    {t:'ANSSI — Guide d\'hygiène informatique',u:'https://cyber.gouv.fr/publications/guide-dhygiene-informatique',m:['fondamentaux']},
    {t:'CNIL — Hypertrucage (deepfake)',u:'https://www.cnil.fr/fr/hypertrucage-deepfake',m:['incident']},
    {t:'CNIL — Le RGPD',u:'https://www.cnil.fr/fr/reglement-europeen-protection-donnees',m:['incident','fondamentaux']},
    {t:'Cybermalveillance.gouv.fr — piratage de messagerie, fraude au faux ordre de virement',u:'https://www.cybermalveillance.gouv.fr/',m:['incident']},
    {t:'Microsoft Learn — répondre à un compte de messagerie compromis (Microsoft 365)',u:'https://learn.microsoft.com/',m:['incident']},
    {t:'OWASP Top 10',u:'https://owasp.org/www-project-top-ten/',m:['fondamentaux','devsecops','secure']},
    {t:'ANSSI — CyberDico, le dictionnaire de la cybersécurité',u:'https://cyber.gouv.fr/cyberdico/',m:['incident']},
    {t:'ANSSI — Panorama de la cybermenace 2025',u:'https://cyber.gouv.fr/actualites/panorama-de-la-cybermenace-2025/',m:['incident']},
    {t:'CERT-FR — alertes et avis de sécurité',u:'https://cert.ssi.gouv.fr/',m:['incident']},
    {t:'ENISA — Threat Landscape 2025',u:'https://www.enisa.europa.eu/publications/enisa-threat-landscape-2025',m:['incident']},
    {t:'Gandalf (Lakera) — jeu d\'injection de prompt cité dans le cahier des charges UE3-3',u:'https://gandalf.lakera.ai/',m:['secure']},
    {t:'MITRE ATT&CK',u:'https://attack.mitre.org/',m:['fondamentaux','supervision']},
    {t:'Documentation de la bibliothèque Python requests',u:'https://requests.readthedocs.io/en/latest/',m:['js','devsecops']},
    {t:'PyPI, le dépôt des paquets Python',u:'https://pypi.org/',m:['js']},
    {t:'PokéAPI (API utilisée dans les exercices)',u:'https://pokeapi.co/',m:['js']}
  ],
  autres:[
    {t:'Agenda de la promo : calendrier iCal de l\'école (Aimaira), mis à jour avec tools/agenda.py. Seuls les dates, horaires, intitulés et salles sont repris.'},
    {t:'Encadré « Infos pratiques » de l\'agenda : documents « Dates importantes », « Planning 2026-2027 », « Notation RootMe », « Barème » et « Fiche notation » de l\'engagement étudiant et « Règles d\'assiduité » publiés sur le Classroom GCS1 2026-2027. Les contacts et adresses du personnel ne sont pas repris.'}
  ]
};
