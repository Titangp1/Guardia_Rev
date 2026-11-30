/* Guardia_Rev · infos pratiques de l'année, affichées sur la page Agenda.
   D'après les documents « Dates importantes », « Notation RootMe », « Barème » et « Fiche notation » de l'engagement
   étudiant et « Règles d'assiduité » du Classroom GCS1 2026-2027. Aucune donnée personnelle (contacts, adresses). */
window.GR=window.GR||{subjects:[]};
GR.infos={
  rendus:[
    {d:'2027-01-13',h:'23:59',t:'Root-Me PRO : 3 000 points sur la sélection B1',s:'Semestre 1'},
    {d:'2027-01-13',h:'23:59',t:'Fiche d\'engagement étudiant du semestre 1, avec les justificatifs',s:'Semestre 1'},
    {d:'2027-05-05',h:'23:59',t:'Root-Me PRO : 3 000 points sur la sélection B1',s:'Semestre 2'},
    {d:'2027-05-05',h:'23:59',t:'Fiche d\'engagement étudiant du semestre 2',s:'Semestre 2'}
  ],
  dates:[
    ['Semestre 1','Vacances du 21 décembre 2026 au 1er janvier 2027 · partiels du 11 au 13 janvier 2027 · jury vers le 22 février 2027'],
    ['Semestre 2','Vacances du 15 au 19 février et du 12 au 16 avril 2027 · partiels du 3 au 5 mai 2027 · jury vers le 7 juin 2027'],
    ['Rattrapages','Du 14 au 18 juin 2027 (semestres 1 et 2)']
  ],
  rootme:[
    'Objectif B1 : 3 000 points par semestre, uniquement sur les challenges de la sélection B1 (2 à 4 h de travail par semaine).',
    'Chaque semestre est évalué séparément : pas de compensation entre S1 et S2, et un challenge validé au S1 ne compte pas une seconde fois au S2.',
    'Root-Me PRO : compteurs remis à zéro, environ 90 % de nouveaux challenges, flags individuels, aucun transfert de points depuis Root-Me classique.',
    'Une attestation Root-Me est délivrée en fin de Bachelor.'
  ],
  engagement:{
    regle:'Note de base 7/20, puis chaque action justifiée ajoute des points (3 au maximum par action), dans la limite de 20/20. Aucune action déclarée = 0/20. Il faut au moins 7/20 pour valider au partiel. La qualité compte plus que le nombre.',
    actions:[
      ['Certification reconnue en cyber (OSCP, CEH, Security+, eJPT…)',3],
      ['Article de fond sur une thématique cyber (2 à 3 pages)',3],
      ['Projet abouti pour le compte d\'une entreprise',3],
      ['Write-up de CTF publié ou classement notable',2],
      ['Participation à la rédaction d\'un article de fond',2],
      ['Intervention ou talk technique (interne ou externe)',2],
      ['Organiser un événement cyber (CTF, bug bounty, hackathon…)',2],
      ['Membre actif d\'une association (BDE, GTF…) ou d\'une association cyber reconnue (CLUSIR…)',2],
      ['Délégué de classe',2],
      ['Représenter sa filière (JPO, salon, forum lycée…)',2],
      ['Participer à l\'organisation d\'un événement cyber',1],
      ['Suppléant actif de classe',1],
      ['Participer à un événement cyber (CTF, bug bounty…)',1],
      ['Être recommandé par son intervenant comme moteur sur un projet',1]
    ]
  },
  assiduite:{
    paliers:[
      ['8 h','Mail d\'alerte'],
      ['12 h','Courrier de rappel à l\'ordre, transmis à la direction, au référent financier et au tuteur en entreprise'],
      ['16 h','Convocation au conseil de discipline (blâme, exclusion temporaire ou définitive)']
    ],
    regle:'Heures d\'absence et de retard non justifiées, cumulées sur toute l\'année. Sont justifiés seulement : une situation administrative (examen du permis, fête religieuse, période de réserve, convocation officielle), médicale sérieuse ou familiale sérieuse, avec un justificatif écrit envoyé dans les 48 heures. Transport, réveil ou rendez-vous personnel ne sont pas des motifs justifiés.'
  }
};
