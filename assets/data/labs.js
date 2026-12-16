/* Guardia_Rev · exercices du Labo DevSecOps, d'après DEVLAB, le laboratoire conçu par Raphaël (rbaude@guardiaschool.fr).
   Ils ne s'affichent que dans le Labo (onglet « Exercices ») : rien n'apparaît dans les matières.
   Chaque exercice : id, t (titre), theme (sql ou api), q (consigne), outil (onglet du Labo pour aller plus loin), et
   - sql : SQLite tourne dans le navigateur (sql.js) ; chaque exécution repart de la base d'exemple, la correction
     compare le résultat à celui d'une requête de référence ;
   - api : vraies requêtes vers des API publiques (PokéAPI, CatFacts), tâches validées sur les réponses reçues ;
   - quiz : questions corrigées immédiatement (choix) et JSON collé depuis sa propre application (json).
   Les identifiants de tâche (id) servent à enregistrer la progression : ne pas les changer. */
window.GR=window.GR||{subjects:[]};

GR.bases={
gameshelf:`
CREATE TABLE utilisateurs (
  id INTEGER PRIMARY KEY,
  pseudo VARCHAR(50)
);
CREATE TABLE jeux (
  id INTEGER PRIMARY KEY,
  titre VARCHAR(100),
  annee INT,
  genre VARCHAR(50),
  plateforme VARCHAR(50),
  note INT,
  statut VARCHAR(30),
  utilisateur_id INTEGER,
  FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id)
);
INSERT INTO utilisateurs (id, pseudo) VALUES (1, 'Lina'), (2, 'Sam'), (3, 'Noa');
INSERT INTO jeux (id, titre, annee, genre, plateforme, note, statut, utilisateur_id) VALUES
  (1, 'Elden Ring', 2022, 'RPG', 'PC', 96, 'Terminé', 1),
  (2, 'Minecraft', 2011, 'Sandbox', 'PC', 85, 'En cours', 2),
  (3, 'Hollow Knight', 2017, 'Metroidvania', 'Switch', 90, 'Terminé', 1),
  (4, 'Baldur''s Gate 3', 2023, 'RPG', 'PC', 92, 'En cours', 3),
  (5, 'Portal 2', 2011, 'Puzzle', 'PC', 95, 'Terminé', 2),
  (6, 'The Witcher 3', 2015, 'RPG', 'PS4', 93, 'Terminé', 3),
  (7, 'Celeste', 2018, 'Plateforme', 'Switch', 88, 'À faire', 1),
  (8, 'Hades', 2020, 'Roguelike', 'Switch', 94, 'Terminé', 2),
  (9, 'Stardew Valley', 2016, 'Simulation', 'PC', 89, 'En cours', 3),
  (10, 'Tetris', 1984, 'Puzzle', 'Game Boy', 78, 'À faire', NULL);
`};

GR.labs=[
 {id:'gs-creer',t:'Créer la base « gameshelf »',theme:'sql',
  q:'Écrivez les deux <code>CREATE TABLE</code> de la base GameShelf : <code>utilisateurs</code> (id, pseudo) et <code>jeux</code> (id, titre, annee, genre, plateforme, note sur 100, statut, jaquette), chaque jeu étant relié à son propriétaire par une clé étrangère.',
  outil:'sql',
  sql:{taches:[
   {id:'gs-schema',kind:'schema',base:'',
    txt:'Écrivez les deux <code>CREATE TABLE</code>. La correction vérifie les colonnes, les clés primaires et la clé étrangère.',
    code:'CREATE TABLE utilisateurs (\n  id INTEGER PRIMARY KEY,\n  -- ...\n);\n\nCREATE TABLE jeux (\n  -- ...\n);',
    tables:{utilisateurs:['id','pseudo'],jeux:['id','titre','annee','genre','plateforme','note','statut','jaquette','utilisateur_id']},
    fk:['jeux','utilisateur_id','utilisateurs','id']}
  ]}},
 {id:'gs-lire',t:'Lire, rechercher et trier',theme:'sql',
  q:'Sur la base GameShelf (3 utilisateurs, 10 jeux), écrivez les <code>SELECT</code> demandés. Chaque requête est exécutée dans votre navigateur et comparée au résultat attendu.',
  outil:'schemas',
  sql:{taches:[
   {id:'gs-all',kind:'select',base:'gameshelf',ref:'SELECT * FROM jeux',txt:'Tous les jeux.'},
   {id:'gs-cols',kind:'select',base:'gameshelf',ref:'SELECT titre, annee FROM jeux',txt:'Uniquement les titres et les années.'},
   {id:'gs-2020',kind:'select',base:'gameshelf',ref:'SELECT * FROM jeux WHERE annee > 2020',txt:'Les jeux sortis après 2020.'},
   {id:'gs-rpg',kind:'select',base:'gameshelf',ref:'SELECT * FROM jeux WHERE genre = \'RPG\' AND annee > 2015',txt:'Les RPG sortis après 2015.'},
   {id:'gs-fini',kind:'select',base:'gameshelf',ref:'SELECT * FROM jeux WHERE note >= 80 AND statut = \'Terminé\'',txt:'Les jeux notés au moins 80 et « Terminé ».'},
   {id:'gs-entre',kind:'select',base:'gameshelf',ref:'SELECT * FROM jeux WHERE annee BETWEEN 2010 AND 2020',txt:'Les jeux sortis entre 2010 et 2020 (inclus).'},
   {id:'gs-top3',kind:'select',base:'gameshelf',ref:'SELECT * FROM jeux ORDER BY note DESC LIMIT 3',ordre:true,txt:'Les trois jeux les mieux notés, du meilleur au moins bon.'},
   {id:'gs-injection',kind:'injection',base:'gameshelf',
    txt:'Bonus sécurité : votre recherche par titre colle la saisie dans la requête. Trouvez une saisie qui affiche <b>tous</b> les jeux, puis comparez avec la requête paramétrée.'}
  ]}},
 {id:'gs-modifier',t:'Modifier, supprimer et relier',theme:'sql',
  q:'Modifiez une note, supprimez un jeu, puis reliez chaque jeu à son propriétaire avec une jointure. Chaque essai repart de la base d\'origine : vous ne pouvez rien casser.',
  outil:'sql',
  sql:{taches:[
   {id:'gs-update',kind:'mutation',base:'gameshelf',ref:'UPDATE jeux SET note = 95 WHERE id = 4',verif:'SELECT id, note FROM jeux ORDER BY id',txt:'Passez la note du jeu d\'id 4 à 95.'},
   {id:'gs-delete',kind:'mutation',base:'gameshelf',ref:'DELETE FROM jeux WHERE id = 7',verif:'SELECT id FROM jeux ORDER BY id',txt:'Supprimez le jeu d\'id 7.'},
   {id:'gs-join',kind:'select',base:'gameshelf',ref:'SELECT jeux.titre, jeux.annee, utilisateurs.pseudo FROM jeux JOIN utilisateurs ON jeux.utilisateur_id = utilisateurs.id',
    txt:'Affichez le titre, l\'année et le pseudo du propriétaire de chaque jeu. Pourquoi Tetris n\'apparaît-il pas ?'}
  ]}},
 {id:'methodes',t:'Les bonnes méthodes et les bons codes',theme:'api',
  q:'L\'application des Pokémon favoris : pour chaque action, choisissez la méthode HTTP ou le code de statut que doit utiliser l\'API.',
  outil:'api',
  quiz:{taches:[
   {id:'crud-liste',kind:'choix',options:['GET','POST','PUT','PATCH','DELETE'],bonne:0,txt:'Afficher la liste des Pokémon favoris : quelle méthode ?',bravo:'GET lit sans rien modifier.'},
   {id:'crud-ajout',kind:'choix',options:['GET','POST','PUT','PATCH','DELETE'],bonne:1,txt:'Ajouter un nouveau favori : quelle méthode ?',bravo:'POST crée une ressource (réponse 201 Created).'},
   {id:'crud-surnom',kind:'choix',options:['PUT','PATCH'],bonne:1,txt:'Modifier seulement le surnom d\'un favori : PUT ou PATCH ?',bravo:'PATCH modifie une partie ; PUT remplacerait tout l\'objet.'},
   {id:'crud-suppr',kind:'choix',options:['GET','POST','PUT','PATCH','DELETE'],bonne:4,txt:'Supprimer un favori : quelle méthode ?',bravo:'DELETE, souvent avec 204 No Content en réponse.'},
   {id:'crud-404',kind:'choix',options:['200','201','400','404','500'],bonne:3,txt:'Demander un Pokémon qui n\'existe pas : quel code ?',bravo:'404 Not Found. 5xx serait une erreur du serveur, 4xx une erreur du client.'}
  ]}},
 {id:'flask',t:'Ta première route Flask',theme:'api',
  q:'Créez <code>app.py</code> avec une route <code>/api/pokemon</code> qui renvoie en JSON votre prénom et votre Pokémon préféré. Lancez-la sur votre PC, puis collez ici ce qu\'affiche le navigateur.',
  outil:'json',
  quiz:{taches:[
   {id:'flask-route',kind:'json',cles:['prenom','pokemon'],
    txt:'Lancez votre <code>app.py</code>, ouvrez <code>http://127.0.0.1:5000/api/pokemon</code> et collez ici ce que le navigateur affiche.'},
   {id:'flask-liste',kind:'json',liste:2,cles:['nom'],
    txt:'Bonus : collez la réponse de votre route qui renvoie une <b>liste</b> de deux Pokémon (chacun avec un <code>nom</code>).'},
   {id:'flask-debug',kind:'choix',options:['Oui, c\'est pratique pour voir les erreurs','Non : sa page d\'erreur permet d\'exécuter du code Python sur le serveur','Oui, si le port est 5000'],bonne:1,
    txt:'Le corrigé lance <code>app.run(debug=True)</code>. Peut-on garder <code>debug=True</code> en production ?',bravo:'Jamais en production : la console du débogueur exécute du code sur le serveur (OWASP A05).'}
  ]}},
 {id:'pokeapi',t:'PokéAPI : afficher un sprite au clic',theme:'api',
  q:'Interrogez la PokéAPI comme le ferait votre page web : envoyez la requête, trouvez dans la réponse JSON l\'image et le premier type du Pokémon, puis regardez ce qui se passe avec un nom inconnu.',
  outil:'api',
  api:{url:'https://pokeapi.co/api/v2/pokemon/pikachu',hotes:['pokeapi.co'],taches:[
   {id:'poke-get',kind:'statut',hote:'pokeapi.co',chemin:'/api/v2/pokemon/',statut:200,
    txt:'Récupérez le Pokémon de votre choix : envoyez <code>GET https://pokeapi.co/api/v2/pokemon/&lt;nom&gt;</code> et obtenez un code <b>200</b>.'},
   {id:'poke-sprite',kind:'chemin',source:'pokeapi.co',attendu:'sprites.front_default',apercu:'image',
    txt:'Dans la réponse, trouvez le chemin JavaScript de l\'image (le sprite). Écrivez-le comme dans votre code, par exemple <code>p.nom_du_champ</code>.'},
   {id:'poke-type',kind:'chemin',source:'pokeapi.co',attendu:'types[0].type.name',
    txt:'Trouvez maintenant le chemin du <b>premier type</b> du Pokémon (une liste, puis un objet).'},
   {id:'poke-404',kind:'statut',hote:'pokeapi.co',chemin:'/api/v2/pokemon/',statut:404,
    txt:'Demandez un Pokémon qui n\'existe pas. Quel code obtenez-vous ?',
    bravo:'404 Not Found. Attention : <code>fetch</code> ne lève pas d\'erreur sur un 404, il faut tester <code>rep.ok</code> avant de lire le JSON.'}
  ]}},
 {id:'catfacts',t:'Routes Flask CatFacts et PokéAPI',theme:'api',
  q:'Avant d\'écrire vos routes Flask <code>/api/catfact</code> et <code>/api/pokemon/&lt;nom&gt;</code>, regardez ce que renvoient les deux API qu\'elles vont appeler, et ce que votre route doit répondre si l\'une d\'elles tombe.',
  outil:'api',
  api:{url:'https://catfact.ninja/fact',hotes:['catfact.ninja','pokeapi.co'],taches:[
   {id:'cat-get',kind:'statut',hote:'catfact.ninja',chemin:'/fact',statut:200,
    txt:'Appelez l\'API que votre route <code>/api/catfact</code> devra interroger : <code>GET https://catfact.ninja/fact</code>.'},
   {id:'cat-fact',kind:'chemin',source:'catfact.ninja',attendu:'fact',
    txt:'Quel chemin donne le texte du fait ? (dans votre route : <code>r.json()[...]</code>, ici en notation JavaScript, par exemple <code>data.champ</code>)'},
   {id:'poke-stats',kind:'chemin',source:'pokeapi.co',attendu:'stats[0].base_stat',
    txt:'Pour <code>/api/pokemon/&lt;nom&gt;</code> : appelez PokéAPI, puis donnez le chemin de la <b>valeur</b> de la première statistique.'},
   {id:'cat-502',kind:'choix',options:['200 OK','404 Not Found','500 Internal Server Error','502 Bad Gateway'],bonne:3,
    txt:'catfact.ninja ne répond plus. Quel code votre route Flask doit-elle renvoyer au navigateur ?',
    bravo:'502 Bad Gateway : votre serveur va bien, c\'est le service qu\'il interroge qui a échoué. 500 voudrait dire que votre propre code a planté.'}
  ]}},
 {id:'banque',t:'API Banque : endpoints et validation',theme:'api',
  q:'Une API bancaire : créer et supprimer un compte, retirer de l\'argent, faire un virement. Pour chaque situation, choisissez la bonne méthode, le bon code ou le bon ordre de travail.',
  outil:'api',
  quiz:{taches:[
   {id:'bank-create',kind:'choix',options:['GET /accounts → 200','POST /accounts → 201','PUT /accounts → 200','POST /accounts → 200'],bonne:1,
    txt:'Créer un compte : quelle méthode, et quel code en cas de succès ?',bravo:'POST crée une ressource, et 201 Created le confirme.'},
   {id:'bank-delete',kind:'choix',options:['200 OK','201 Created','204 No Content','404 Not Found'],bonne:2,
    txt:'Supprimer un compte : quel code de succès quand il n\'y a rien à renvoyer ?',bravo:'204 No Content : réussi, sans corps de réponse.'},
   {id:'bank-negatif',kind:'choix',options:['200, et le solde baisse de 50','400 Bad Request','404 Not Found','500 Internal Server Error'],bonne:1,
    txt:'Un client demande un retrait de -50 €. Que doit répondre l\'API ?',bravo:'400 : la donnée envoyée est invalide. On valide le montant (> 0) avant de toucher au solde.'},
   {id:'bank-inconnu',kind:'choix',options:['400','401','404','409'],bonne:2,
    txt:'Retrait sur le compte 999, qui n\'existe pas ?',bravo:'404 Not Found : la ressource demandée n\'existe pas.'},
   {id:'bank-virement',kind:'choix',options:['Retirer de A, enregistrer, puis vérifier que B existe','Tout vérifier (comptes, montant, solde) avant de modifier quoi que ce soit','Déposer sur B d\'abord, puis retirer de A'],bonne:1,
    txt:'Un virement de A vers B : dans quel ordre travailler ?',bravo:'On vérifie tout d\'abord. Sinon, une erreur à mi-chemin peut faire disparaître l\'argent.'}
  ]}}
];
