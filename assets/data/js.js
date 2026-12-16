/* Guardia_Rev · JavaScript & API (cours « JS et API », « Backend et BDD », « Docker » et « GitHub Actions », Y. Baghdadi) : API, requests, JavaScript, DOM, fetch, Flask, SQL, Docker, CI/CD. */
window.GR=window.GR||{subjects:[]};
GR.subjects.push({
id:'js', name:'JavaScript & API', icon:'JS', color:'linear-gradient(140deg,#eab308,#a16207)',
exam:'UE DevSecOps · Cours « JavaScript et API », « Backend et base de données », « Docker » et « GitHub Actions »',
short:'API (définition, types, documentation), requests et venv, bases de JavaScript, DOM, fetch et async/await, Flask, exercices CatFacts, PokéAPI, TMDB, Banque, JWT ; back-end Flask, CRUD et codes HTTP, bases de données SQLite et MySQL, SQL (CREATE, INSERT, SELECT, WHERE, ORDER BY, UPDATE, DELETE, JOIN) ; Docker (conteneur, image, Dockerfile, volumes, Docker Compose) ; CI/CD avec GitHub Actions (workflow YAML, fail fast, shift left, Gitleaks, Flake8, Bandit, pip-audit, Trivy, ZAP, supply chain).',
intro:'Le cours « JavaScript et API » : ce qu\'est une API et comment la lire, la consommer depuis Python (requests) et depuis le navigateur (JavaScript, fetch), manipuler la page (DOM), puis exposer ses propres routes avec Flask, enregistrer les données dans une base SQL (projet bibliothèque de jeux vidéo) conteneuriser l\'application avec Docker et automatiser ses contrôles de sécurité avec GitHub Actions. Exemples fil rouge : Pokémon et jeux vidéo.',
fiche:[
{t:'Qu\'est-ce qu\'une API ?',h:`
<p>Une <b>API</b> (<i>Application Programming Interface</i>) est une <b>interface entre deux applications</b> : un contrat qui dit quelles demandes on peut faire et sous quelle forme arrive la réponse.</p>
<div class="tip">Vous en utilisez déjà une : le module <code>random</code> de Python est une « petite API locale ». On demande un nombre avec <code>randint</code> ou <code>choice</code>, Python répond. Une <b>API web</b> fait la même chose, mais le service est <b>hébergé ailleurs</b> et renvoie des données réelles (météo, scores, cartes…).</div>
<h3>Le trajet d'une requête</h3>
<div class="flow"><span>Appli web<br><small>navigateur</small></span><i>→</i><span>Internet</span><i>→</i><span>API</span><i>→</i><span>Serveur web</span><i>→</i><span>Base de données</span></div>
<p>La <b>requête</b> part de l'application, traverse Internet jusqu'à l'API ; l'API interroge le serveur et la base, puis renvoie une <b>réponse</b> (souvent du JSON).</p>
<h3>L'analogie du restaurant</h3>
<div class="tbl"><table><tr><th>Restaurant</th><th>Informatique</th></tr>
<tr><td>Le client passe commande</td><td>L'utilisateur (navigateur, appli) envoie une requête</td></tr>
<tr><td><b>Le serveur</b> prend la commande et rapporte le plat</td><td><b>L'API</b> transmet la demande et rapporte la réponse</td></tr>
<tr><td>Le chef cuisine en cuisine</td><td>Le back-end (serveur, base de données) fait le travail</td></tr></table></div>
<p>Le client n'entre jamais en cuisine : il n'a besoin de connaître que le <b>menu</b> (la documentation de l'API).</p>
<h3>Exemple concret : l'appli météo</h3>
<ol><li>Je consulte mon appli météo : elle <b>ne mesure pas</b> la température dehors.</li>
<li>Elle envoie une <b>requête</b> à l'API d'un serveur météo.</li>
<li>Le serveur météo répond à l'API avec le temps qu'il fait.</li>
<li>L'API répond à notre application, qui affiche le résultat.</li></ol>
<p>Exemples d'API connues : <b>Google Maps</b> (applis de livraison), <b>API météo</b> (Open-Meteo, Météo-France), <b>YouTube</b>, <b>GitHub</b>… et on peut aussi <b>coder sa propre API</b>.</p>
<h3>Une bonne API est une API bien documentée</h3>
<p>La documentation liste pour chaque <b>endpoint</b> (adresse, ex. <code>/v1/meteofrance</code>) ses <b>paramètres</b> :</p>
<div class="tbl"><table><tr><th>Paramètre</th><th>Format</th><th>Obligatoire</th><th>Défaut</th><th>Rôle</th></tr>
<tr><td><code>latitude</code>, <code>longitude</code></td><td>décimal</td><td>oui</td><td>–</td><td>coordonnées du lieu</td></tr>
<tr><td><code>hourly</code></td><td>liste de textes</td><td>non</td><td>–</td><td>variables heure par heure</td></tr>
<tr><td><code>temperature_unit</code></td><td>texte</td><td>non</td><td><code>celsius</code></td><td><code>fahrenheit</code> possible</td></tr>
<tr><td><code>timezone</code></td><td>texte</td><td>non</td><td><code>GMT</code></td><td><code>auto</code> = fuseau du lieu</td></tr></table></div>
<div class="key">Avant de coder, on <b>lit la doc</b> : URL de l'endpoint, méthode HTTP, paramètres obligatoires, valeurs par défaut, format de la réponse, besoin d'une clé.</div>`},
{t:'Les différents types d\'API',h:`
<div class="tbl"><table><tr><th>Type</th><th>Description</th><th>Exemple</th></tr>
<tr><td><b>Ouverte / publique</b></td><td>Accessible à tous, partage de données ou de services</td><td>API météo, Google Maps</td></tr>
<tr><td><b>Interne / privée</b></td><td>Réservée à l'usage interne d'une entreprise</td><td>API interne d'une appli</td></tr>
<tr><td><b>Partenaire</b></td><td>Accessible seulement à certains partenaires</td><td>API PayPal pour l'e-commerce</td></tr>
<tr><td><b>REST</b></td><td>Basée sur HTTP, des <b>ressources</b> (URL), <b>sans état</b> (stateless)</td><td>API GitHub, Twitter</td></tr>
<tr><td><b>Bibliothèque</b></td><td>Interface pour utiliser les fonctions d'une bibliothèque</td><td>jQuery, NumPy, <code>random</code></td></tr>
<tr><td><b>WebSocket</b></td><td>Communication <b>bidirectionnelle en temps réel</b></td><td>Chat en ligne, jeux</td></tr>
<tr><td><b>GraphQL</b></td><td>Le client demande <b>exactement</b> les champs voulus</td><td>Shopify GraphQL</td></tr>
<tr><td><b>Streaming</b></td><td>Envoie des données en continu</td><td>Twitter Streaming API</td></tr>
<tr><td><b>Événementielle</b></td><td>Déclenchée par un événement (le serveur vous appelle)</td><td>Webhooks</td></tr>
<tr><td><b>Bas niveau</b></td><td>Accès direct au système ou au matériel</td><td>API Windows, appels système Linux</td></tr></table></div>
<p><b>Stateless</b> (REST) : chaque requête contient tout ce qu'il faut pour être traitée ; le serveur ne garde pas de « conversation » entre deux requêtes. D'où le <b>jeton</b> (token) envoyé à chaque appel pour s'authentifier.</p>
<div class="tip">Un <b>webhook</b> inverse le sens habituel : ce n'est pas vous qui interrogez l'API, c'est le service qui appelle <i>votre</i> URL quand un événement se produit (paiement reçu, push sur GitHub…).</div>`},
{t:'Consommer une API en Python (requests, pip, venv)',h:`
<p>Les bibliothèques Python sont publiées sur <b>PyPI</b> (<code>pypi.org</code>) et s'installent avec <b>pip</b>, le gestionnaire de paquets de Python (comme <code>apt</code> ou <code>pacman</code> sous Linux). Pour appeler une API : la bibliothèque <b>requests</b>.</p>
<h3>Travailler proprement : l'environnement virtuel</h3>
<pre><code>python3 -m venv venv               # créer l'environnement (dossier venv/)
venv\\Scripts\\activate              # l'activer sous Windows
source venv/bin/activate           # l'activer sous Linux / macOS
pip install -r requirements.txt    # installer les dépendances du projet
pip freeze &gt; requirements.txt      # figer les versions installées</code></pre>
<p><code>requirements.txt</code> liste une dépendance par ligne : <code>requests</code>, <code>flask</code>, <code>black</code>, <code>pytest</code>, <code>ruff</code>… Le dossier <code>venv/</code> va dans le <code>.gitignore</code>.</p>
<h3>Premier appel : CatFacts</h3>
<pre><code>import requests

reponse = requests.get("https://catfact.ninja/fact", timeout=5)
print(reponse.status_code)        # 200 si tout va bien
donnees = reponse.json()          # JSON → dictionnaire Python
print(donnees["fact"])            # le fait sur les chats</code></pre>
<h3>Paramètres, erreurs et clé d'API</h3>
<pre><code>import os, requests

def chercher_films(texte, page=1):
    try:
        r = requests.get(
            "https://api.themoviedb.org/3/search/movie",
            params={"query": texte, "page": page},           # → ?query=...&amp;page=1
            headers={"Authorization": f"Bearer {os.getenv('TMDB_API_KEY')}"},
            timeout=5,
        )
        r.raise_for_status()          # lève une erreur si 4xx / 5xx
        return r.json()["results"]
    except requests.RequestException as e:
        print("API indisponible :", e)
        return []</code></pre>
<ul><li><code>params=</code> construit la chaîne de requête ; <code>json=</code> envoie un corps JSON (POST/PUT).</li>
<li><code>timeout</code> : sans lui, le programme peut attendre indéfiniment.</li>
<li><code>raise_for_status()</code> transforme une réponse 404 ou 500 en exception.</li>
<li>La clé vient de <code>os.getenv(...)</code> (fichier <code>.env</code> non versionné, secret GitHub en CI) : <b>jamais en dur dans le code</b>.</li></ul>`},
{t:'JavaScript : où et comment ?',h:`
<p><b>JavaScript</b> est le langage du <b>navigateur</b> : il rend la page interactive (clics, affichage dynamique, appels d'API). Il s'exécute <b>côté client</b>, sur la machine de l'utilisateur. On voit ses messages dans la <b>console</b> des outils de développement (<kbd>F12</kbd>).</p>
<h3>Inclure un script dans la page</h3>
<pre><code>&lt;!-- Dans index.html --&gt;
&lt;head&gt;
  &lt;script src="/static/js/app.js" defer&gt;&lt;/script&gt;
&lt;/head&gt;</code></pre>
<div class="key">Sans <code>defer</code>, le script peut s'exécuter <b>avant</b> que les éléments HTML de la page soient chargés : <code>document.querySelector("#bouton")</code> renvoie alors <code>null</code>. <code>defer</code> attend la fin de l'analyse du HTML.</div>
<h3>Python vs JavaScript</h3>
<div class="tbl"><table><tr><th>Python</th><th>JavaScript</th></tr>
<tr><td><code>nom = "Pikachu"</code></td><td><code>const nom = "Pikachu";</code></td></tr>
<tr><td><code>niveau = 12</code></td><td><code>let niveau = 12;</code></td></tr>
<tr><td><code>print(nom)</code></td><td><code>console.log(nom);</code></td></tr>
<tr><td><code>if niveau &gt; 10:</code> + indentation</td><td><code>if (niveau &gt; 10) { … }</code></td></tr>
<tr><td><code>True</code> / <code>False</code> / <code>None</code></td><td><code>true</code> / <code>false</code> / <code>null</code></td></tr>
<tr><td><code>and</code> / <code>or</code> / <code>not</code></td><td><code>&amp;&amp;</code> / <code>||</code> / <code>!</code></td></tr>
<tr><td><code>def f(x):</code></td><td><code>function f(x) { }</code> ou <code>(x) =&gt; { }</code></td></tr>
<tr><td>liste <code>[1, 2]</code>, dictionnaire <code>{"a": 1}</code></td><td>tableau <code>[1, 2]</code>, objet <code>{ a: 1 }</code></td></tr>
<tr><td><code>len(liste)</code></td><td><code>tableau.length</code></td></tr>
<tr><td><code>liste.append(x)</code></td><td><code>tableau.push(x)</code></td></tr></table></div>
<p>En JavaScript, ce sont les <b>accolades</b> qui délimitent les blocs (l'indentation n'est que de la lisibilité) et les conditions sont entre <b>parenthèses</b>.</p>`},
{t:'Variables, types et affichage',h:`
<pre><code>const nomDresseur = "Yamine";   // const : ne sera pas réassignée
let niveau = 30;                // let : pourra changer (niveau = 31)
niveau++;                       // niveau vaut 31</code></pre>
<ul><li><code>const</code> par défaut ; <code>let</code> si la valeur doit changer. L'ancien <code>var</code> est à éviter (portée confuse).</li>
<li>Attention aux noms globaux du navigateur : <code>name</code> existe déjà (<code>window.name</code>), préférez <code>nomDresseur</code>.</li></ul>
<h3>Types de base</h3>
<pre><code>const nom = "Pikachu";       // string (texte)
let niveau = 12;             // number (entiers ET décimaux)
let estKO = false;           // boolean
let pokemonChoisi = null;    // null : absence VOLONTAIRE de valeur
let x;                       // undefined : jamais affectée
typeof niveau                // "number"</code></pre>
<h3>Afficher</h3>
<pre><code>console.log(\`Le dresseur est \${nomDresseur}, niveau \${niveau}\`);   // gabarit (backticks)
console.log("Le dresseur est " + nomDresseur + ", niveau " + niveau); // concaténation
console.log("Le dresseur est", nomDresseur, ", niveau", niveau);      // plusieurs arguments
alert("UN POKEMON SAUVAGE APPARAIT !!");                            // fenêtre bloquante</code></pre>
<p>Le <b>gabarit</b> (<i>template literal</i>) s'écrit entre <b>backticks</b> <code>\`…\`</code> et insère des valeurs avec <code>\${…}</code> : c'est l'équivalent de la f-string Python <code>f"{nom}"</code>.</p>`},
{t:'Conditions, === et point-virgule',h:`
<h3>== ou === ?</h3>
<pre><code>console.log(5 == "5");    // true  : "5" est converti en nombre avant la comparaison
console.log(5 === "5");   // false : nombre et texte sont de types différents</code></pre>
<div class="key">Utilisez toujours <code>===</code> (égalité <b>stricte</b> : même valeur <b>et</b> même type) et <code>!==</code>. Le <code>==</code> convertit les types et donne des surprises (<code>0 == ""</code> est vrai).</div>
<pre><code>if (pokemonChoisi === null) {
  console.log("Choisis un Pokémon avant de continuer.");
} else if (nom === "Pikachu") {
  console.log("Pikachu, je te choisis !");
} else {
  console.log("Erreur");
}</code></pre>
<h3>; or not ; ? Telle est la question</h3>
<p>JavaScript ajoute souvent les points-virgules tout seul… mais pas toujours.</p>
<pre><code>// Sans point-virgule :
const message = "Bonjour"
[1, 2, 3].forEach((nombre) =&gt; console.log(nombre))
// → Uncaught TypeError: "Bonjour"[(1, 2, 3)].forEach is not a function</code></pre>
<p>Sans <code>;</code>, la ligne qui commence par <code>[</code> est collée à la précédente : JavaScript lit <code>"Bonjour"[1, 2, 3]</code>. Avec <code>const message = "Bonjour";</code> le code affiche bien 1, 2, 3.</p>
<div class="trap">Mettez un <code>;</code> à la fin de chaque instruction : c'est la convention du cours et cela évite ce piège.</div>`},
{t:'Boucles et fonctions',h:`
<h3>while</h3>
<pre><code>while (niveau &lt; 10) {
  niveau++;
}
while (!estKO) {
  // instructions du combat
  break;            // sort de la boucle
}</code></pre>
<h3>for : trois écritures</h3>
<pre><code>const listAttack = ["Éclair", "Vive-Attaque", "Fatal-Foudre"];

for (let index = 0; index &lt; listAttack.length; index++) {   // classique, avec index
  const attaqueChoisie = listAttack[index];
  console.log("Attaque :", attaqueChoisie);
}

for (const attaqueOf of listAttack) {                          // for...of : chaque élément
  console.log("Attaque (of) :", attaqueOf);
}

listAttack.forEach((attaqueFleche) =&gt; {                        // forEach + fonction fléchée
  console.log("Attaque (fleche) :", attaqueFleche);
});</code></pre>
<div class="tip">Lire <code>=&gt;</code> comme « <b>reçoit</b> … <b>et fait</b> … ». Ici : la fonction <b>reçoit</b> <code>attaqueFleche</code> <b>et fait</b> <code>console.log(...)</code>. <code>forEach</code> l'appelle une fois par élément.</div>
<div class="trap"><code>for...of</code> parcourt les <b>valeurs</b> d'un tableau. <code>for...in</code> parcourt les <b>clés</b> (les index "0", "1"…) : ne pas confondre.</div>
<h3>Fonctions</h3>
<pre><code>function afficherPokemon(nom, niveau) {
  console.log(nom + " est au niveau " + niveau);
}
afficherPokemon("Pikachu", 12);

const doubler = (x) =&gt; x * 2;        // fléchée sur une ligne : return implicite
const saluer = (nom) =&gt; {            // avec accolades : return obligatoire
  return \`Salut \${nom} !\`;
};</code></pre>`},
{t:'Objets et tableaux (forEach, map, filter)',h:`
<p>Un <b>objet</b> rassemble les informations d'une même chose (l'équivalent du dictionnaire Python) ; un <b>tableau</b> est une liste ordonnée.</p>
<pre><code>const pokemon = {
  nom: "Pikachu",
  niveau: 12,
  attaques: ["Éclair", "Vive-Attaque"]
};
console.log(pokemon.nom);          // "Pikachu"  (notation point)
console.log(pokemon["niveau"]);    // 12         (notation crochets)
console.log(pokemon.attaques[0]);  // "Éclair"
pokemon.niveau = 13;               // modifier (même si l'objet est const)
pokemon.type = "électrik";         // ajouter une propriété</code></pre>
<p><code>const</code> empêche de <b>réassigner</b> la variable, pas de modifier le contenu de l'objet.</p>
<h3>Un tableau d'objets</h3>
<pre><code>const equipe = [
  { nom: "Pikachu",    niveau: 12, type: "electrik" },
  { nom: "Bulbizarre", niveau: 8,  type: "plante" },
  { nom: "Salamèche",  niveau: 15, type: "feu" },
];

equipe.forEach((p) =&gt; console.log(p.nom));               // agir sur chacun (ne renvoie rien)
const noms = equipe.map((p) =&gt; p.nom);                  // ["Pikachu", "Bulbizarre", "Salamèche"]
const forts = equipe.filter((p) =&gt; p.niveau &gt;= 10);     // Pikachu et Salamèche
const feu = equipe.find((p) =&gt; p.type === "feu");       // le premier qui correspond
</code></pre>
<div class="tbl"><table><tr><th>Méthode</th><th>Renvoie</th><th>Usage</th></tr>
<tr><td><code>forEach</code></td><td>rien (<code>undefined</code>)</td><td>faire une action sur chaque élément</td></tr>
<tr><td><code>map</code></td><td>un <b>nouveau tableau de même taille</b>, transformé</td><td>extraire ou convertir</td></tr>
<tr><td><code>filter</code></td><td>un nouveau tableau avec les éléments qui passent le test</td><td>trier, rechercher</td></tr>
<tr><td><code>find</code></td><td>le premier élément trouvé (ou <code>undefined</code>)</td><td>chercher un seul élément</td></tr></table></div>
<h3>Objet JavaScript ↔ JSON</h3>
<pre><code>const texte = JSON.stringify(pokemon);   // objet → texte JSON (pour l'envoyer)
const objet = JSON.parse(texte);         // texte JSON → objet</code></pre>`},
{t:'Le DOM : manipuler la page',h:`
<p>Le <b>DOM</b> (<i>Document Object Model</i>) est la représentation de la page HTML sous forme d'arbre d'objets que JavaScript peut lire et modifier.</p>
<pre><code>&lt;p id="info"&gt;Tiens, un paragraphe tout seul !&lt;/p&gt;
&lt;button id="bouton"&gt;Voir mon Pokémon&lt;/button&gt;
&lt;button id="reset"&gt;Reset le paragraphe&lt;/button&gt;</code></pre>
<pre><code>const monInfo = document.querySelector("#info");     // # = id, . = classe, sinon balise
const monBouton = document.querySelector("#bouton");
const monReset = document.querySelector("#reset");

monBouton.addEventListener("click", () =&gt; {
  console.log("Clic !");
  monInfo.textContent = "Pikachu de niveau 12 !";
});

// Équivalent avec une fonction nommée (on passe la fonction, SANS parenthèses) :
function afficherInfo() {
  monInfo.textContent = "Pikachu de niveau 12 !";
}
monBouton.addEventListener("click", afficherInfo);</code></pre>
<ul><li><code>querySelector</code> renvoie le <b>premier</b> élément trouvé (ou <code>null</code>) ; <code>querySelectorAll</code> les renvoie tous.</li>
<li>Événements utiles : <code>click</code>, <code>mouseover</code> / <code>mouseout</code> (survol), <code>input</code>, <code>submit</code>, <code>keydown</code>.</li>
<li>Créer un élément : <code>document.createElement("img")</code>, puis <code>img.src = url</code> et <code>parent.appendChild(img)</code>.</li></ul>
<div class="trap"><b>Sécurité</b> : <code>textContent</code> affiche du texte brut. <code>innerHTML</code> interprète le HTML : y mettre une donnée venant d'un utilisateur ou d'une API, c'est ouvrir la porte au <b>XSS</b> (injection de script). Préférez <code>textContent</code>.</div>
<div class="tip">Erreur classique : <code>addEventListener("click", afficherInfo())</code> avec parenthèses <b>appelle</b> la fonction tout de suite et passe son résultat (<code>undefined</code>). Il faut passer la fonction elle-même.</div>`},
{t:'Asynchrone : fetch, promesses, async / await',h:`
<p>Un appel réseau prend du temps. JavaScript ne bloque pas la page en attendant : l'appel est <b>asynchrone</b>. <code>fetch()</code> renvoie une <b>promesse</b> (« je te donnerai la réponse plus tard »).</p>
<pre><code>async function chargerDonnees() {
  const reponse = await fetch("https://pokeapi.co/api/v2/pokemon/mewtwo");
  const pokemon = await reponse.json();

  console.log(pokemon.name);                // "mewtwo"
  console.log(pokemon.types[0].type.name);  // "psychic"
}
chargerDonnees();</code></pre>
<ul><li><code>async</code> devant la fonction autorise <code>await</code> à l'intérieur.</li>
<li><code>await</code> attend que la promesse soit <b>résolue</b> sans figer la page.</li>
<li><b>Deux</b> attentes : <code>fetch</code> (les en-têtes de la réponse) puis <code>.json()</code> (lire et convertir le corps).</li></ul>
<h3>Version robuste</h3>
<pre><code>async function afficherSprite(nom) {
  try {
    const rep = await fetch(\`https://pokeapi.co/api/v2/pokemon/\${nom.toLowerCase()}\`);
    if (!rep.ok) throw new Error("Pokémon introuvable (" + rep.status + ")");
    const p = await rep.json();
    document.querySelector("#sprite").src = p.sprites.front_default;
    document.querySelector("#nom").textContent = p.name;
  } catch (e) {
    document.querySelector("#nom").textContent = e.message;
  }
}
document.querySelector("#go").addEventListener("click", () =&gt; afficherSprite("pikachu"));</code></pre>
<div class="key"><code>fetch</code> ne lève <b>pas</b> d'erreur sur un 404 ou un 500 : seule une panne réseau la fait échouer. Il faut tester <code>reponse.ok</code> (vrai pour 200 à 299) ou <code>reponse.status</code>.</div>
<p>Écriture équivalente avec <code>.then()</code> : <code>fetch(url).then(r =&gt; r.json()).then(p =&gt; console.log(p.name)).catch(console.error);</code></p>
<p><b>CORS</b> : par sécurité, le navigateur bloque la lecture d'une réponse venant d'un autre domaine si ce serveur ne l'autorise pas (en-tête <code>Access-Control-Allow-Origin</code>). Solution courante : passer par son propre back-end.</p>`},
{t:'Front-end, back-end Python et API externe',h:`
<p>L'architecture des exercices (portfolio « Pokéweb ») tient en trois couches qui se parlent en <b>HTTP / JSON</b> :</p>
<div class="flow col"><span><b>Front-end</b> · HTML / CSS / JavaScript<br><small>affichage des cartes, recherche, interactions</small></span><i>↕ HTTP / JSON</i><span><b>Back-end</b> · Python (Flask)<br><small>API maison, gestion de la collection, traitement des données</small></span><i>↕ HTTP / JSON</i><span><b>API externe</b> · PokéAPI<br><small>données, sprites, statistiques</small></span></div>
<h3>Exposer des routes avec Flask</h3>
<pre><code>from flask import Flask, jsonify, render_template
import requests

app = Flask(__name__)

@app.get("/")
def accueil():
    return render_template("index.html")      # la page (templates/index.html)

@app.get("/api/catfact")
def catfact():
    r = requests.get("https://catfact.ninja/fact", timeout=5)
    return jsonify({"fact": r.json()["fact"]})

@app.get("/api/pokemon/&lt;nom&gt;")
def pokemon(nom):
    r = requests.get(f"https://pokeapi.co/api/v2/pokemon/{nom}", timeout=5)
    if r.status_code == 404:
        return jsonify({"erreur": "inconnu"}), 404
    p = r.json()
    return jsonify({
        "nom": p["name"],
        "sprite": p["sprites"]["front_default"],
        "stats": {s["stat"]["name"]: s["base_stat"] for s in p["stats"]},
    })

if __name__ == "__main__":
    app.run(debug=True)       # jamais debug=True en production</code></pre>
<p>Côté navigateur : <code>const data = await (await fetch("/api/catfact")).json();</code> puis on affiche <code>data.fact</code> sous le bouton.</p>
<div class="key">Pourquoi passer par son back-end ? Il <b>cache la clé d'API</b> (elle reste sur le serveur, jamais dans le JavaScript que tout le monde peut lire), il <b>filtre</b> les données renvoyées, il évite les soucis de <b>CORS</b> et peut <b>mettre en cache</b>.</div>
<p>Organisation conseillée : <code>app.py</code> (routes), <code>services/tmdb.py</code> (client de l'API, lit <code>os.getenv("TMDB_API_KEY")</code>), <code>templates/</code>, <code>static/js/app.js</code>, <code>tests/</code>, <code>README.md</code>.</p>`},
{t:'Les exercices du cours, de CatFacts au JWT',h:`
<div class="tbl"><table><tr><th>Exercice</th><th>À faire</th><th>Notions</th></tr>
<tr><td>JS 1 · Découvrir JS</td><td>Fonction qui affiche le nom du Pokémon préféré dans la console (F12)</td><td>console.log, let/const, types, if/else, fonctions</td></tr>
<tr><td>JS 2 · Tableaux et objets</td><td>Stocker 5 Pokémon dans un tableau d'objets et les afficher</td><td>objets, tableaux, forEach, map, filter</td></tr>
<tr><td>JS 3 · Le DOM</td><td>Bouton « Afficher mon Pokémon préféré » ; image au survol</td><td>querySelector, textContent, click, mouseover</td></tr>
<tr><td>JS 4 · fetch</td><td>Récupérer son Pokémon sur PokéAPI et afficher son sprite au clic</td><td>HTTP, JSON, fetch, promesses, async/await</td></tr>
<tr><td>API 1 · CatFacts</td><td>Bouton « Cat Facts » qui appelle <code>catfact.ninja/fact</code> et affiche la réponse dessous</td><td>requests, affichage</td></tr>
<tr><td>API 2 · PokéAPI</td><td>Bouton, choix du Pokémon, statistiques et sprite sur le portfolio</td><td>JSON imbriqué</td></tr>
<tr><td>API 3 · Organisation</td><td>2 à 3 routes Flask max : une pour CatFacts, une pour PokéAPI</td><td>routes, back-end</td></tr>
<tr><td>API 4 · README</td><td>Documenter le projet dans <code>README.md</code></td><td>documentation</td></tr>
<tr><td>API 5 · PokéTCG</td><td>Cartes filtrées par type, rareté, HP minimum ; image, nom, HP, type ; recherche ; bonus pagination de 20</td><td>paramètres, pagination, filtres</td></tr>
<tr><td>API 6 · TMDB (avec clé)</td><td><code>GET /movies/search?q=…&amp;page=…</code>, <code>GET /movies/&lt;id&gt;</code>, <code>POST /favorites</code> (JSON local), <code>GET /favorites</code></td><td>clé via os.getenv, .env, secret GitHub, retries, pytest, lint</td></tr>
<tr><td>API 7 · Banque</td><td>Comptes (créer, afficher, supprimer), dépôts, retraits, transferts, historique, JSON comme base</td><td>validation : solde jamais négatif, montant &gt; 0</td></tr>
<tr><td>API 8 · Todolist sécurisée</td><td>Création de compte, connexion, JWT, routes protégées, CRUD du profil</td><td>authentification, tests, linting</td></tr></table></div>
<h3>Le JWT en bref</h3>
<p>Un <b>JWT</b> (<i>JSON Web Token</i>) est un jeton <code>en-tête.contenu.signature</code> (trois parties en Base64URL). Après la connexion, le serveur le <b>signe</b> avec une clé secrète et le renvoie ; le client l'envoie ensuite à chaque requête :</p>
<pre><code>Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiI0MiJ9.signature</code></pre>
<ul><li>Le serveur <b>vérifie la signature</b> et la date d'expiration (<code>exp</code>) avant de servir une route protégée : sinon <b>401</b>.</li>
<li>Le contenu est seulement <b>encodé, pas chiffré</b> : n'y mettez jamais de mot de passe.</li>
<li>Les mots de passe sont stockés <b>hachés</b> (bcrypt, argon2), jamais en clair ; la clé de signature est un <b>secret</b> (variable d'environnement).</li></ul>`},
{t:'JavaScript, c\'est quoi ? (zéro prérequis)',h:`
<p>Pas besoin de savoir coder pour commencer. Cette section explique juste <b>à quoi sert</b> JavaScript et <b>où on le tape</b>.</p>
<h3>Trois langages, trois rôles</h3>
<div class="tbl"><table><tr><th>Langage</th><th>Rôle</th><th>Image</th></tr>
<tr><td><b>HTML</b></td><td>Le contenu : titres, textes, boutons</td><td>Les murs de la maison</td></tr>
<tr><td><b>CSS</b></td><td>L'apparence : couleurs, tailles, positions</td><td>La peinture et la déco</td></tr>
<tr><td><b>JavaScript</b></td><td>Le comportement : réagir à un clic, calculer, aller chercher des données</td><td>L'électricité : ce qui fait bouger les choses</td></tr></table></div>
<p>JavaScript tourne <b>dans le navigateur</b> (Chrome, Firefox, Edge…) : rien à installer.</p>
<h3>Où taper son premier code : la console</h3>
<ol><li>Ouvre n'importe quelle page web.</li>
<li>Appuie sur <kbd>F12</kbd> (ou clic droit → <b>Inspecter</b>).</li>
<li>Clique sur l'onglet <b>Console</b>.</li>
<li>Tape une ligne puis <kbd>Entrée</kbd> : le navigateur l'exécute tout de suite.</li></ol>
<pre><code>2 + 3                    // la console répond : 5
"Bonjour"                // un texte s'écrit entre guillemets
console.log("Salut !")   // affiche Salut ! dans la console</code></pre>
<div class="tip">Tout ce qui suit <code>//</code> est un <b>commentaire</b> : une note pour les humains, que l'ordinateur ignore.</div>
<h3>Le vocabulaire minimum</h3>
<ul><li><b>Instruction</b> : une ligne qui donne un ordre (afficher, calculer…). On la termine par <code>;</code>.</li>
<li><b>Valeur</b> : une donnée, par exemple <code>12</code> (un nombre) ou <code>"Pikachu"</code> (un texte).</li>
<li><b>Variable</b> : une boîte avec une étiquette, qui garde une valeur pour plus tard.</li>
<li><b>Fonction</b> : une action toute prête, comme <code>console.log(...)</code> qui affiche quelque chose.</li></ul>
<div class="key">À retenir : JavaScript se tape dans la console (<kbd>F12</kbd>), il fait « bouger » la page, et <code>console.log()</code> sert à afficher un résultat pour vérifier ce qu'on fait.</div>`},
{t:'Tes premières lignes, pas à pas',h:`
<p>Cinq petites étapes à taper toi-même dans la console. Ne passe à la suivante que quand la précédente marche.</p>
<h3>Étape 1 · Afficher un message</h3>
<pre><code>console.log("Je commence le JavaScript");</code></pre>
<p>Le texte est entre <b>guillemets</b>. Sans eux, JavaScript croit que c'est un nom de variable et affiche une erreur.</p>
<h3>Étape 2 · Faire un calcul</h3>
<pre><code>console.log(10 + 5);    // 15
console.log(10 * 2);    // 20  (* = multiplier)
console.log(10 / 4);    // 2.5 (/ = diviser)</code></pre>
<h3>Étape 3 · Ranger une valeur dans une variable</h3>
<pre><code>let age = 19;
console.log(age);       // 19
age = age + 1;          // on change la valeur
console.log(age);       // 20</code></pre>
<p><code>let</code> crée la boîte, <code>age</code> est son étiquette, <code>=</code> veut dire « ranger dedans » (ce n'est pas une égalité de maths).</p>
<h3>Étape 4 · Coller du texte et une variable</h3>
<pre><code>let prenom = "Lina";
console.log("Bonjour " + prenom);   // Bonjour Lina</code></pre>
<p>Le <code>+</code> entre deux textes les <b>colle</b> bout à bout. Pense à l'espace dans <code>"Bonjour "</code>.</p>
<h3>Étape 5 · Prendre une décision</h3>
<pre><code>let note = 14;
if (note >= 10) {
  console.log("Validé");
} else {
  console.log("À retravailler");
}</code></pre>
<p>Ce qui est entre <code>( )</code> est la <b>question</b> ; le bloc entre <code>{ }</code> s'exécute seulement si la réponse est oui, sinon on passe dans <code>else</code>.</p>
<h3>Les erreurs de débutant (et comment les lire)</h3>
<div class="tbl"><table><tr><th>Message dans la console</th><th>Ce que ça veut dire</th></tr>
<tr><td><code>ReferenceError: prenom is not defined</code></td><td>Variable inconnue : faute de frappe, ou guillemets oubliés autour d'un texte.</td></tr>
<tr><td><code>SyntaxError: Unexpected token</code></td><td>Il manque ou il y a en trop une parenthèse, une accolade, une virgule ou un guillemet.</td></tr>
<tr><td><code>Identifier 'age' has already been declared</code></td><td>Tu as écrit deux fois <code>let age</code> : la deuxième fois, écris seulement <code>age = …</code>.</td></tr></table></div>
<div class="key">Quand ces cinq étapes sont faciles, passe à la section « JavaScript : où et comment ? » puis « Variables, types et affichage ».</div>`},
{t:'Flask et le CRUD : méthodes HTTP et codes de statut',h:`
<p>Le <b>back-end</b> est la partie du site qui tourne sur le serveur : il reçoit les demandes du navigateur, applique la logique métier, interroge la base de données et renvoie une réponse (souvent en <b>JSON</b>). Dans le cours, c'est <b>Flask</b> (Python).</p>
<h3>L'architecture complète</h3>
<p><b>Front-end</b> (HTML, CSS, JavaScript, dans le navigateur) ⇄ <i>HTTP / JSON avec fetch()</i> ⇄ <b>Back-end</b> (Flask : routes API, logique, validation) ⇄ <i>SQL</i> ⇄ <b>Base de données</b> (MySQL ou SQLite : les données restent après la fermeture du site).</p>
<h3>Les méthodes HTTP et le CRUD</h3>
<div class="tbl"><table><tr><th>Méthode</th><th>Rôle</th><th>CRUD</th><th>Exemple de route</th></tr>
<tr><td><code>GET</code></td><td>Lire, récupérer</td><td>Read</td><td><code>GET /api/pokemon</code></td></tr>
<tr><td><code>POST</code></td><td>Créer une ressource</td><td>Create</td><td><code>POST /api/pokemon</code></td></tr>
<tr><td><code>PUT</code></td><td>Remplacer une ressource entière</td><td>Update</td><td><code>PUT /api/pokemon/25</code></td></tr>
<tr><td><code>PATCH</code></td><td>Modifier une partie</td><td>Update</td><td><code>PATCH /api/pokemon/25</code></td></tr>
<tr><td><code>DELETE</code></td><td>Supprimer</td><td>Delete</td><td><code>DELETE /api/pokemon/25</code></td></tr></table></div>
<div class="key"><b>PUT ou PATCH ?</b> PUT renvoie l'objet <b>complet</b> qui remplace l'ancien ; PATCH n'envoie que le champ modifié (par exemple seulement le surnom d'un favori).</div>
<h3>Les codes de statut</h3>
<ul><li><b>200 OK</b> : la demande a réussi.</li><li><b>201 Created</b> : une ressource a été créée (réponse typique à un POST).</li><li><b>400 Bad Request</b> : la demande est mal formée (champ manquant, mauvais type).</li><li><b>404 Not Found</b> : la ressource n'existe pas (un Pokémon inconnu).</li><li><b>500 Internal Server Error</b> : erreur côté serveur (bug, base injoignable).</li></ul>
<div class="tip">Les codes 2xx = succès, 4xx = erreur du <b>client</b>, 5xx = erreur du <b>serveur</b>.</div>
<h3>Une application Flask minimale</h3>
<pre><code>from flask import Flask, render_template, jsonify
import requests

monSite = Flask(__name__)

@monSite.route("/")                 # page principale
def homePage():
    return render_template("index.html")

@monSite.route("/pokeapi/api")      # route API : renvoie du JSON
def get_pokeapi():
    pkmn = requests.get("https://pokeapi.co/api/v2/pokemon/poliwrath").json()
    return jsonify(pkmn)

monSite.run(debug=True)</code></pre>
<p>Une <b>route</b> associe une URL à une fonction Python. <code>render_template</code> renvoie une page du dossier <code>templates/</code> ; <code>jsonify</code> renvoie des données JSON. Les fichiers CSS, JS et images vont dans <code>static/</code>.</p>
<pre><code>mon_projet/
├── app.py
├── templates/   index.html
└── static/      style.css, script.js, images/</code></pre>
<p>Côté front, on « consomme » sa propre route exactement comme une API externe :</p>
<pre><code>const response = await fetch("/pokeapi/api");
const pokemon = await response.json();
pokeInfo.textContent = pokemon.name;</code></pre>
<div class="trap"><b>À retenir</b> : le navigateur est le <b>client</b>, Flask est le <b>serveur</b>. <code>requests</code> <i>appelle</i> une API ; Flask permet d'en <i>construire</i> une. <code>debug=True</code> est réservé au développement : jamais en production (il affiche le code et permet d'exécuter des commandes).</div>`},
{t:'Pourquoi une base de données ? Tables, lignes et clé primaire',h:`
<p>Si la bibliothèque de jeux est stockée dans une variable Python (<code>jeux = ["Elden Ring", "Minecraft"]</code>), tout disparaît quand le programme s'arrête : les variables vivent en <b>mémoire vive (RAM)</b>, les modifications sont perdues et doivent être recréées au prochain lancement.</p>
<p>Une donnée <b>persistante</b> reste disponible après l'arrêt du programme : elle est enregistrée dans un système de stockage (disque dur, SSD). C'est le rôle de la <b>base de données</b>.</p>
<h3>Le vocabulaire</h3>
<ul><li>Une base de données contient des <b>tables</b>.</li><li>Une <b>table</b> ressemble à une feuille Excel.</li><li>Une <b>colonne</b> représente une information (titre, année, note).</li><li>Une <b>ligne</b> représente un enregistrement (un jeu).</li><li>La <b>clé primaire</b> (<code>PRIMARY KEY</code>, souvent <code>id</code>) identifie chaque ligne de manière <b>unique</b>.</li></ul>
<div class="tbl"><table><tr><th>id</th><th>titre</th><th>annee</th><th>note</th></tr><tr><td>1</td><td>Elden Ring</td><td>2022</td><td>96</td></tr><tr><td>2</td><td>Minecraft</td><td>2011</td><td>85</td></tr></table></div>
<div class="key">Deux jeux peuvent avoir le <b>même nom</b>, mais jamais le <b>même identifiant</b> : on désigne une ligne par son id, c'est plus fiable. Supprimer la ligne supprime aussi sa clé primaire.</div>`},
{t:'SQLite ou MySQL ?',h:`
<p><b>SQL</b> (<i>Structured Query Language</i>) est le langage pour parler aux bases de données relationnelles. Deux façons de l'utiliser dans le projet :</p>
<div class="tbl"><table><tr><th></th><th>SQLite</th><th>MySQL</th></tr>
<tr><td>Où sont les données ?</td><td>Dans un simple fichier (<code>instance/database.sqlite</code>)</td><td>Sur un <b>serveur</b> de base de données</td></tr>
<tr><td>Accès</td><td>L'application lit le fichier directement</td><td>Les applications se connectent au serveur et envoient des requêtes</td></tr>
<tr><td>Avantages</td><td>Rien à installer, un fichier suffit, idéal pour apprendre</td><td>Écritures simultanées, gestion des utilisateurs et permissions, outils d'administration</td></tr>
<tr><td>Inconvénients</td><td>Écritures concurrentes limitées, pas de gestion des utilisateurs, pas de serveur centralisé</td><td>Configuration (utilisateurs, mots de passe, droits), maintenance : mises à jour, sauvegardes, surveillance</td></tr></table></div>
<div class="tip">Pour voir le contenu d'un fichier SQLite dans VS Code : l'extension <b>SQLite Viewer</b>.</div>
<div class="trap">En sécurité : le fichier <code>.sqlite</code> contient toutes les données. Il ne doit <b>jamais</b> être versionné sur GitHub ni servi par le site (ajoutez <code>instance/</code> au <code>.gitignore</code>).</div>`},
{t:'SQL : créer les tables, types et clé étrangère',h:`
<h3>Les types principaux</h3>
<div class="tbl"><table><tr><th>Type</th><th>Utilité</th><th>Exemple</th></tr>
<tr><td><code>INT</code> / <code>INTEGER</code></td><td>Nombre entier</td><td>90</td></tr>
<tr><td><code>VARCHAR(100)</code></td><td>Texte limité à 100 caractères</td><td>'Portal 2'</td></tr>
<tr><td><code>TEXT</code></td><td>Texte long</td><td>une description</td></tr>
<tr><td><code>DECIMAL(4,1)</code></td><td>Décimal précis (4 chiffres dont 1 après la virgule)</td><td>18.5</td></tr>
<tr><td><code>DATE</code></td><td>Date</td><td>'2026-12-02'</td></tr></table></div>
<h3>Créer une table</h3>
<pre><code>CREATE TABLE jeux_video (
    id INTEGER PRIMARY KEY,
    titre VARCHAR(100),
    annee INT,
    genre VARCHAR(50),
    statut VARCHAR(30),
    note INT
);</code></pre>
<h3>Relier deux tables : FOREIGN KEY</h3>
<p>À quel utilisateur appartient chaque jeu ? On crée deux tables et on les relie par un identifiant : c'est une base <b>relationnelle</b>.</p>
<pre><code>CREATE TABLE utilisateurs (
    id INTEGER PRIMARY KEY,
    pseudo VARCHAR(50)
);

CREATE TABLE jeux (
    id INTEGER PRIMARY KEY,
    titre VARCHAR(100),
    utilisateur_id INTEGER,
    FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id)
);</code></pre>
<div class="key">La <b>clé étrangère</b> <code>utilisateur_id</code> contient l'<code>id</code> d'une ligne d'une <b>autre</b> table. Ici, Elden Ring et GTA V ont <code>utilisateur_id = 1</code> : ils appartiennent à Alex.</div>`},
{t:'SQL : ajouter, lire, filtrer, trier, modifier, supprimer, relier',h:`
<div class="tbl"><table><tr><th>Action</th><th>Commande</th></tr>
<tr><td>Créer une table</td><td><code>CREATE TABLE</code></td></tr><tr><td>Ajouter</td><td><code>INSERT INTO</code></td></tr><tr><td>Lire</td><td><code>SELECT</code></td></tr><tr><td>Filtrer</td><td><code>WHERE</code></td></tr><tr><td>Trier</td><td><code>ORDER BY</code></td></tr><tr><td>Limiter</td><td><code>LIMIT</code></td></tr><tr><td>Modifier</td><td><code>UPDATE … SET</code></td></tr><tr><td>Supprimer</td><td><code>DELETE FROM</code></td></tr><tr><td>Relier</td><td><code>JOIN … ON</code></td></tr></table></div>
<p>Le CRUD en SQL : <b>C</b>reate = <code>INSERT</code>, <b>R</b>ead = <code>SELECT</code>, <b>U</b>pdate = <code>UPDATE</code>, <b>D</b>elete = <code>DELETE</code>.</p>
<pre><code>-- Ajouter un jeu
INSERT INTO jeux_video (titre, annee, genre, statut, note)
VALUES ('Portal 2', 2011, 'Réflexion', 'Terminé', 100);

-- Lire tout, ou seulement certaines colonnes
SELECT * FROM jeux_video;
SELECT titre, note FROM jeux_video;

-- Filtrer
SELECT * FROM jeux_video WHERE statut = 'En cours';
SELECT * FROM jeux_video WHERE note &gt;= 95;
SELECT * FROM jeux_video WHERE genre = 'RPG' AND annee &gt; 2015;
SELECT * FROM jeux_video WHERE annee BETWEEN 2010 AND 2020;

-- Trier (DESC = décroissant, ASC = croissant) et limiter : le top 5
SELECT * FROM jeux_video ORDER BY note DESC LIMIT 5;

-- Modifier et supprimer : TOUJOURS avec un WHERE
UPDATE jeux_video SET note = 100 WHERE id = 1;
DELETE FROM jeux_video WHERE id = 3;

-- Relier deux tables : le pseudo du propriétaire de chaque jeu
SELECT jeux.titre, utilisateurs.pseudo
FROM jeux
JOIN utilisateurs ON jeux.utilisateur_id = utilisateurs.id;</code></pre>
<div class="trap"><b>Le WHERE est vital</b> : <code>UPDATE jeux_video SET note = 100;</code> sans WHERE modifie <b>toutes</b> les lignes, et <code>DELETE FROM jeux_video;</code> vide toute la table. Vérifiez toujours la condition avant de lancer.</div>
<div class="tip">Les textes vont entre apostrophes <code>'En cours'</code>, les nombres sans. <code>JOIN</code> rassemble les informations de plusieurs tables ; <code>ON</code> indique comment les lignes correspondent.</div>`},
{t:'Relier Flask à la base : le projet bibliothèque de jeux',h:`
<p>Le projet : une webapp pour créer et partager sa <b>bibliothèque de jeux vidéo</b>. Chaque utilisateur ajoute ses jeux, les renseigne (titre, année, genre, plateforme, note sur 100, statut, jaquette), les recherche, les modifie, les supprime et affiche son <b>Top 5</b>. À la fin, un camarade récupère l'application, la lance et teste qu'elle fonctionne.</p>
<h3>Le modèle du cours : config.py et get_db()</h3>
<p>Le chemin de la base est rangé dans <code>config.py</code>, pour ne pas « polluer » <code>app.py</code> :</p>
<pre><code># config.py
import os

class Config:
    DATABASE = os.path.join(
        os.path.abspath(os.path.dirname(__file__)),
        "instance",          # le dossier instance
        "database.sqlite"    # le fichier SQLite
    )</code></pre>
<pre><code># app.py
from flask import Flask
import sqlite3
from config import Config

monSite = Flask(__name__)
monSite.config.from_object(Config)   # « prends toutes les variables de Config »

def get_db():
    # crée le fichier s'il n'existe pas, puis s'y connecte
    return sqlite3.connect(monSite.config["DATABASE"])

@monSite.route("/route_vers_ma_db")
def index():
    db = get_db()
    cursor = db.cursor()
    cursor.execute("""
        SELECT * FROM jeux_video WHERE annee = 2015
    """)
    datas = cursor.fetchall()   # toutes les lignes trouvées
    db.commit()                 # enregistre (comme Ctrl + S)
    db.close()                  # ferme la base proprement
    return str(datas)</code></pre>
<div class="trap"><code>sqlite3.connect</code> crée le <b>fichier</b> s'il n'existe pas, mais pas le <b>dossier</b> : il faut que <code>instance/</code> existe (le créer à la main ou avec <code>os.makedirs(..., exist_ok=True)</code>).</div>
<h3>Le chemin d'une donnée</h3>
<ol><li>JavaScript récupère les valeurs du formulaire et envoie un <code>fetch</code> en <code>POST</code> à Flask.</li><li>Flask lit le JSON reçu, vérifie les champs et exécute un <code>INSERT</code>.</li><li>Flask répond (201 si c'est bon, 400 si un champ manque).</li><li>JavaScript rafraîchit la bibliothèque avec un <code>GET /api/jeux</code> : les cartes sont générées depuis les données, plus écrites en dur dans le HTML.</li></ol>
<pre><code>import sqlite3
from flask import Flask, jsonify, request

app = Flask(__name__)

def db():
    con = sqlite3.connect("instance/database.sqlite")
    con.row_factory = sqlite3.Row          # lignes lisibles comme des dictionnaires
    return con

@app.get("/api/jeux")
def lister():
    genre = request.args.get("genre")      # GET /api/jeux?genre=RPG
    sql, params = "SELECT * FROM jeux", []
    if genre:
        sql += " WHERE genre = ?"
        params.append(genre)
    rows = db().execute(sql, params).fetchall()
    return jsonify([dict(r) for r in rows])

@app.post("/api/jeux")
def ajouter():
    d = request.get_json()
    if not d or not d.get("titre"):
        return jsonify(erreur="titre manquant"), 400
    con = db()
    con.execute("INSERT INTO jeux (titre, annee, note) VALUES (?, ?, ?)",
                (d["titre"], d.get("annee"), d.get("note")))
    con.commit()
    return jsonify(ok=True), 201</code></pre>
<div class="trap"><b>Sécurité : les <code>?</code> ne sont pas un détail.</b> Ce sont des <b>requêtes paramétrées</b> : la valeur est envoyée à part, jamais collée dans le texte SQL. Construire la requête avec <code>f"... WHERE titre = '{titre}'"</code> ouvre une <b>injection SQL</b> : avec un titre comme <code>' OR '1'='1</code>, l'attaquant lit ou supprime toute la base (OWASP A03 Injection).</div>
<div class="key"><b>Le formulaire de l'exercice 7.</b> Le modèle fourni envoie le formulaire avec <code>action="/action_page.php"</code> et <code>.submit()</code> : c'est un exemple générique. Avec Flask, on ne recharge pas la page : JavaScript lit les champs puis envoie un <code>fetch</code> en <code>POST</code> à une route Flask.
<pre><code>&lt;form id="ajoutJeu"&gt;
  Titre du jeu : &lt;input type="text" id="titre"&gt;
  Genre : &lt;input type="text" id="genre"&gt;
  &lt;input type="button" id="btnAjout" value="Ajouter à ma bibliothèque"&gt;
&lt;/form&gt;

&lt;script&gt;
document.getElementById("btnAjout").addEventListener("click", async () =&gt; {
  const jeu = {
    titre: document.getElementById("titre").value,
    genre: document.getElementById("genre").value
  };
  const rep = await fetch("/api/jeux", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(jeu)
  });
  if (rep.ok) location.reload();   // la bibliothèque est actualisée
});
&lt;/script&gt;</code></pre></div>
<div class="tip">Les filtres (recherche par titre, genre, année, note minimale) passent en paramètres d'URL : <code>GET /api/jeux?genre=RPG&amp;note_min=90</code>. Flask construit une requête SQL adaptée, toujours avec des <code>?</code>.</div>`},
{t:'Docker : conteneur, image et « chez moi ça marche »',h:`
<p>Le problème classique du développeur : <b>« mon code marche chez moi, mais pas ailleurs »</b>. Même code, et pourtant ça casse sur le PC du voisin ou sur le serveur. Les causes : une <b>autre version de Python</b>, d'<b>autres librairies</b> (ou d'autres versions), un <b>autre système</b>. C'est le cauchemar du Dev, et surtout de l'Ops.</p>
<div class="tbl"><table><tr><th>Mot</th><th>Définition du cours</th></tr>
<tr><td><b>Container</b></td><td>Une boîte qui contient votre application <b>et ses dépendances</b> (requests, flask, etc.). Le container <b>isole</b> l'application.</td></tr>
<tr><td><b>Docker</b></td><td>L'outil pour <b>conteneuriser</b> et <b>exécuter</b> des applications.</td></tr></table></div>
<h3>Machine virtuelle ou conteneur ?</h3>
<div class="tbl"><table><tr><th></th><th>Machine virtuelle</th><th>Conteneur Docker</th></tr>
<tr><td>Empilement</td><td>Infrastructure → système hôte → <b>hyperviseur</b> → un <b>système invité complet</b> par application</td><td>Infrastructure → système hôte → <b>Docker Daemon</b> → applications et leurs librairies</td></tr>
<tr><td>Système d'exploitation</td><td>Chaque VM embarque son propre OS (Guest OS)</td><td>Les conteneurs <b>partagent le noyau</b> du système hôte</td></tr>
<tr><td>Poids et démarrage</td><td>Plusieurs Go, démarrage en minutes</td><td>Quelques dizaines de Mo, démarrage en secondes</td></tr>
<tr><td>Exemple du cursus</td><td>OPNsense ou Windows Server sur Proxmox</td><td>L'API Flask du projet</td></tr></table></div>
<h3>Pourquoi Docker dans ce module ?</h3>
<ul><li><b>Tester</b> toutes les applications de la même manière.</li><li><b>Partager</b> un projet : tout le monde l'exécute pareil, sans rien installer à part Docker.</li><li><b>Préparer la CI/CD</b> : la chaîne d'intégration construit et teste la même image que celle qu'on lance en local.</li></ul>
<div class="key">Un conteneur n'est pas une petite VM : il n'a pas de système complet, il <b>isole un processus</b> et emporte ses dépendances. C'est ce qui le rend léger et identique partout.</div>`},
{t:'Dockerfile, image et conteneur : build puis run',h:`
<div class="flow"><span>Dockerfile<br><small>la recette</small></span><i>→ build →</i><span>Image<br><small>le plan</small></span><i>→ run →</i><span>Conteneurs<br><small>l'application qui tourne</small></span></div>
<div class="tbl"><table><tr><th>Élément</th><th>Rôle</th></tr>
<tr><td><b>Dockerfile</b></td><td>Le <b>mode d'emploi</b> pour fabriquer l'image : un script d'instructions</td></tr>
<tr><td><b>Image</b></td><td>Le <b>plan</b>, le modèle, le « blueprint » du conteneur. Elle ne change pas.</td></tr>
<tr><td><b>Conteneur</b></td><td>Une <b>instance</b> de l'image en fonctionnement : le code de l'application et ses dépendances. On peut lancer plusieurs conteneurs depuis la même image.</td></tr></table></div>
<h3>Les instructions principales</h3>
<div class="tbl"><table><tr><th>Instruction</th><th>Rôle</th></tr>
<tr><td><code>FROM</code></td><td>Choisir l'image de base (par exemple <code>python:3.13.7-alpine</code>)</td></tr>
<tr><td><code>WORKDIR</code></td><td>Dossier de travail dans l'image</td></tr>
<tr><td><code>COPY</code></td><td>Copier des fichiers de votre PC vers l'image</td></tr>
<tr><td><code>RUN</code></td><td>Lancer une commande shell pendant la construction (installer les dépendances…)</td></tr>
<tr><td><code>USER</code></td><td>Utilisateur qui lance l'application (pas root)</td></tr>
<tr><td><code>CMD</code></td><td>La commande qui lance l'application au démarrage du conteneur</td></tr></table></div>
<p>L'exemple du cours :</p>
<pre><code>FROM python:3.13.7-alpine

RUN adduser --disabled-password --gecos "" dailycatfacts_user
USER dailycatfacts_user

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

CMD ["python3", "app/main.py"]</code></pre>
<div class="tip"><code>requirements.txt</code> est copié et installé <b>avant</b> le reste du code : tant qu'il ne change pas, Docker réutilise cette étape en cache et la reconstruction est rapide. <code>--no-cache-dir</code> évite de garder les fichiers téléchargés par pip dans l'image.</div>
<h3>Les commandes essentielles</h3>
<div class="tbl"><table><tr><th>Commande</th><th>Rôle</th></tr>
<tr><td><code>docker build -t ma_super_app .</code></td><td>Créer une image nommée <code>ma_super_app</code> à partir du Dockerfile du dossier courant (le <code>.</code>)</td></tr>
<tr><td><code>docker run -p 5000:3234 ma_super_app</code></td><td>Lancer un conteneur depuis l'image, en reliant le port <b>5000 de l'hôte</b> au port <b>3234 du conteneur</b></td></tr>
<tr><td><code>docker ps</code> / <code>docker ps -a</code></td><td>Lister les conteneurs qui tournent / tous les conteneurs, même arrêtés</td></tr>
<tr><td><code>docker stop &lt;nom_ou_id&gt;</code></td><td>Arrêter un conteneur</td></tr>
<tr><td><code>docker pull ubuntu</code></td><td>Télécharger une image depuis Docker Hub</td></tr>
<tr><td><code>docker logs &lt;nom_ou_id&gt;</code></td><td>Afficher ce que l'application écrit</td></tr></table></div>
<div class="trap"><code>-p</code> s'écrit toujours <b>hôte:conteneur</b>. Et dans le conteneur, Flask doit écouter sur <code>0.0.0.0</code> : avec <code>127.0.0.1</code>, il n'accepte que les connexions venant de l'intérieur du conteneur, et le navigateur de votre PC ne l'atteint jamais.</div>
<div class="key">Sécurité : lancez l'application avec un utilisateur <b>non-root</b> (<code>adduser</code> puis <code>USER</code>), partez d'une image <b>légère</b> (<code>alpine</code>, <code>slim</code>) et ne mettez jamais de secret dans le Dockerfile : il resterait dans l'image.</div>`},
{t:'Volumes : un conteneur est éphémère',h:`
<p>Un conteneur est <b>jetable</b>. Quand on le supprime, tout ce qu'il a écrit disparaît : <b>sans volume, vos données disparaissent à chaque nouveau conteneur</b> (base SQLite, <code>data.json</code>…).</p>
<p>Un <b>volume</b> stocke les données <b>en dehors</b> du conteneur, sur votre disque. Le conteneur peut être supprimé et recréé : les données restent.</p>
<div class="tbl"><table><tr><th>Type</th><th>Option</th><th>Où sont les données ?</th></tr>
<tr><td>Dossier de l'hôte (<i>bind mount</i>), vu en cours</td><td><code>-v /chemin/hote:/chemin/container</code></td><td>Dans un dossier précis de votre PC, visible dans l'explorateur</td></tr>
<tr><td>Volume nommé</td><td><code>-v mes-donnees:/app/data</code></td><td>Géré par Docker (<code>docker volume ls</code>)</td></tr></table></div>
<pre><code># PowerShell : le dossier data du projet est partagé avec /app/data du conteneur
docker run -p 5000:5000 -v "\${PWD}/data:/app/data" gameshelf

# Volume nommé : plus simple, recommandé pour une base de données
docker run -p 5000:5000 -v gameshelf-data:/app/data gameshelf</code></pre>
<div class="tip">Le chemin côté conteneur doit être celui où l'application écrit vraiment. Si <code>app.py</code> enregistre dans <code>instance/gameshelf.sqlite</code> et que <code>WORKDIR</code> vaut <code>/app</code>, le volume se monte sur <code>/app/instance</code>.</div>
<div class="trap"><code>docker compose down -v</code> supprime aussi les volumes, donc les données. Sans <code>-v</code>, elles sont conservées.</div>`},
{t:'Docker Compose : plusieurs conteneurs, un seul fichier',h:`
<p><b>Docker Compose</b> gère <b>plusieurs conteneurs en même temps</b> à partir d'un seul fichier, <code>docker-compose.yml</code>. Cas typique : un front-end, un back-end, une base de données…</p>
<div class="tbl"><table><tr><th>Sans Compose</th><th>Avec Compose</th></tr>
<tr><td><code>docker run …</code><br><code>docker run …</code><br><code>docker run …</code></td><td><code>docker compose up</code>. Tout est centralisé, facile à partager, reproductible, avec un <b>réseau automatique</b> entre les services.</td></tr></table></div>
<h3>Chaque service = un conteneur</h3>
<p>On pense « microservices » : besoin d'un front ? un conteneur. D'une base de données ? un conteneur.</p>
<pre><code>services:
  db:
    image: mysql:8.0.19          # image toute faite
    restart: always
    environment:
      MYSQL_DATABASE: exemple
      MYSQL_ROOT_PASSWORD: \${MYSQL_ROOT_PASSWORD}   # lu dans .env
    volumes:
      - db-data:/var/lib/mysql
  app:
    build: ./app                 # construite avec app/Dockerfile
    restart: always
    depends_on:
      - db
  web:
    build: ./web
    ports:
      - "80:80"                  # seul le front est exposé

volumes:
  db-data:</code></pre>
<div class="tbl"><table><tr><th><code>image:</code> (préfaite)</th><th><code>build:</code> (personnalisée)</th></tr>
<tr><td><code>image: nginx</code>. Utile pour un besoin standard, rapide à mettre en place.</td><td><code>build: ./web</code>, construite à partir de votre Dockerfile. Utile pour votre code, une configuration spécifique, vos dépendances.</td></tr></table></div>
<p><b>Structure type :</b> un seul Dockerfile → <code>mon-projet/</code> avec <code>docker-compose.yml</code>, <code>app/Dockerfile</code> et <code>.env</code> ; plusieurs Dockerfile → un dossier par service (<code>web/Dockerfile</code>, <code>db/Dockerfile</code>).</p>
<h3>Les commandes</h3>
<div class="tbl"><table><tr><th>Action</th><th>Commande</th></tr>
<tr><td>Lancer</td><td><code>docker compose up</code></td></tr>
<tr><td>En arrière-plan</td><td><code>docker compose up -d</code></td></tr>
<tr><td>Reconstruire puis lancer</td><td><code>docker compose up --build</code></td></tr>
<tr><td>Voir les logs</td><td><code>docker compose logs</code></td></tr>
<tr><td>Arrêter</td><td><code>docker compose down</code></td></tr></table></div>
<h3>Les bonnes pratiques du cours</h3>
<ul><li>Utiliser un fichier <b><code>.env</code></b> pour les secrets (et l'ajouter au <code>.gitignore</code>).</li><li><b>Nommer les volumes.</b></li><li><b>Ne pas exposer inutilement les ports</b> : la base de données n'a pas besoin de <code>ports:</code>, les autres services la joignent par le réseau interne avec son nom de service (<code>db</code>).</li><li>Utiliser <b><code>depends_on</code></b> pour l'ordre de démarrage.</li><li><b>Versionner</b> le fichier <code>docker-compose.yml</code> dans Git.</li></ul>
<div class="tip">La ligne <code>version: "3.7"</code> en haut des anciens fichiers est aujourd'hui ignorée par Docker Compose : on peut la retirer.</div>`},
{t:'CI/CD : la chaîne qui vérifie chaque push',h:`
<p>Une <b>pipeline CI/CD</b> est une suite d'étapes <b>automatiques</b> lancées à chaque modification du code. Sans elle : « ça marche sur ma machine », des oublis humains, et des failles qui partent en production.</p>
<div class="tbl"><table><tr><th></th><th>Rôle</th></tr>
<tr><td><b>CI</b> · intégration continue</td><td>Tester et valider le code <b>automatiquement à chaque push</b></td></tr>
<tr><td><b>CD</b> · déploiement continu</td><td>Livrer automatiquement, <b>seulement si tout est passé</b></td></tr></table></div>
<p>Une pipeline DevSecOps typique :</p>
<div class="flow"><span>Push</span><i>→</i><span>Gitleaks<br><small>secrets</small></span><i>→</i><span>Flake8<br><small>linting</small></span><i>→</i><span>Bandit<br><small>SAST</small></span><i>→</i><span>pip-audit<br><small>SCA</small></span><i>→</i><span>Docker<br><small>build</small></span><i>→</i><span>Trivy<br><small>scan d'image</small></span><i>→</i><span>Docker Hub<br><small>push</small></span><i>→</i><span>ZAP<br><small>DAST</small></span></div>
<p>Elle se déclenche sur un <code>git push</code>, à la création d'une <b>pull request</b> ou lors d'un <b>merge sur main</b>.</p>
<h3>Deux principes</h3>
<div class="tbl"><table><tr><th>Principe</th><th>Idée</th><th>Exemple</th></tr>
<tr><td><b>Fail fast</b></td><td>Une étape échoue → tout s'arrête. On ne construit pas sur une base instable, on ne déploie jamais du code non validé.</td><td>Flake8 échoue : rien d'autre ne tourne. Gitleaks trouve un secret : pas de déploiement.</td></tr>
<tr><td><b>Shift left</b></td><td>Détecter tôt, corriger moins cher : la sécurité n'est pas une étape finale, c'est un réflexe à chaque commit.</td><td>D'après IBM, corriger une faille en production coûte environ <b>30 fois plus</b> qu'en développement.</td></tr></table></div>
<div class="key">Analogie du cours : un avion ne décolle pas si la vérification avant vol échoue, même si les passagers attendent. Et la pipeline ne remplace pas l'humain : elle automatise les vérifications répétables pour que l'humain se concentre sur les failles complexes.</div>`},
{t:'GitHub Actions : écrire un workflow',h:`
<p><b>GitHub Actions</b> automatise ce qu'un développeur fait à la main : lancer des commandes (<code>pip install</code>), tester (pytest, flake8), <b>builder</b> (Docker) et <b>déployer</b> (Docker Hub, AWS…).</p>
<p>Un <b>workflow</b> est un fichier <b>YAML</b> rangé dans <code>.github/workflows/</code> (par exemple <code>.github/workflows/ci.yml</code>). Il dit <b>quand</b> il se lance, <b>sur quelle machine</b> (le <i>runner</i>) et <b>quelles commandes</b> exécuter.</p>
<div class="trap">YAML est un fichier de configuration, pas du Python : tout repose sur l'<b>indentation</b>. Un espace de travers, et le workflow est invalide.</div>
<pre><code>name: CI
on: [push, pull_request]

jobs:
  secrets:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0          # tout l'historique, pour Gitleaks
      - uses: gitleaks/gitleaks-action@v2
        env:
          GITHUB_TOKEN: &#36;{{ secrets.GITHUB_TOKEN }}

  lint:
    needs: secrets               # attend que « secrets » réussisse
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - run: pip install flake8
      - run: flake8 . --max-line-length=120

  build:
    needs: lint
    if: success()
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: docker build -t monapp .</code></pre>
<div class="tbl"><table><tr><th>Mot-clé</th><th>Rôle</th></tr>
<tr><td><code>on</code></td><td>Les déclencheurs : <code>push</code>, <code>pull_request</code>…</td></tr>
<tr><td><code>jobs</code></td><td>Les tâches. Chaque job tourne sur un <b>runner neuf et éphémère</b> : pas de fichiers partagés entre jobs, d'où le <code>checkout</code> au début de chacun</td></tr>
<tr><td><code>needs</code></td><td>Dépendance entre jobs : c'est ce qui fait le <i>fail fast</i></td></tr>
<tr><td><code>if: success()</code></td><td>Condition : ne lancer que si tout ce qui précède a réussi</td></tr>
<tr><td><code>uses</code> / <code>run</code></td><td>Utiliser une action toute faite / lancer une commande</td></tr></table></div>
<h3>Plusieurs jobs plutôt qu'un gros</h3>
<ul><li><b>Parallélisme</b> : SAST et SCA en même temps.</li><li><b>Isolation</b> : un job ne pollue pas l'autre.</li><li><b>Relance ciblée</b> d'un seul job, et lecture plus facile.</li><li>Pour passer un fichier d'un job à l'autre : les <b>artefacts</b> (stockage temporaire de GitHub). Pour accélérer : <code>actions/cache</code>.</li></ul>
<h3>Les secrets</h3>
<p>Jamais de mot de passe ou de token dans le YAML : <b>Settings → Secrets and variables → Actions</b> (ou un coffre-fort type Vault), puis <code>&#36;{{ secrets.DOCKERHUB_TOKEN }}</code> dans le workflow. Pour un token personnel, préférez un <b>token fine-grained</b> : seulement les droits utiles (Contents, Pull requests, Workflows…) et une <b>date d'expiration</b>.</p>`},
{t:'Les contrôles de sécurité de la pipeline',h:`
<div class="tbl"><table><tr><th>Contrôle</th><th>Question posée</th><th>Outils</th><th>Commande</th></tr>
<tr><td><b>Secrets scanning</b></td><td>Un secret est-il dans le code <b>ou dans l'historique Git</b> ?</td><td>Gitleaks</td><td><code>gitleaks detect</code></td></tr>
<tr><td><b>Conformité</b> (linting)</td><td>Le code respecte-t-il les standards (PEP 8) ?</td><td>Flake8, black, ruff, pylint</td><td><code>flake8 . --max-line-length=120</code></td></tr>
<tr><td><b>SAST</b></td><td>Le code comporte-t-il des failles ? (analyse <b>sans exécuter</b>)</td><td>Bandit, Semgrep</td><td><code>bandit -r . --severity-level medium</code></td></tr>
<tr><td><b>SCA</b></td><td>Les dépendances ont-elles des CVE connues ?</td><td>pip-audit, Dependabot</td><td><code>pip-audit -r requirements.txt</code></td></tr>
<tr><td><b>Scan d'image</b> avant le build</td><td>L'image de base est-elle saine ?</td><td>Trivy, Grype, Clair</td><td><code>trivy image python:3.11-slim</code></td></tr>
<tr><td><b>Scan d'image</b> après le build</td><td>L'image finale, <b>avec notre code</b>, est-elle saine ?</td><td>Trivy</td><td>sur l'image construite</td></tr>
<tr><td><b>DAST</b></td><td>L'application <b>qui tourne</b> résiste-t-elle aux attaques ?</td><td>OWASP ZAP</td><td><code>zaproxy/action-baseline</code></td></tr></table></div>
<ul><li><b>Un secret commité est compromis pour toujours</b> : il reste dans l'historique, même supprimé ensuite. Il faut le révoquer.</li>
<li><b>Un code mal formaté</b> est difficile à relire et à auditer : les erreurs de style cachent souvent des erreurs de logique.</li>
<li><b>SCA</b> : Log4Shell (2021), une faille dans une bibliothèque Java, a touché Amazon, Apple, Steam… Dependabot (Settings → Security) ouvre même des pull requests pour mettre à jour.</li>
<li><b>Pré-build vs post-build</b> : avant, on scanne seulement l'image de base ; après, l'image complète, avec les dépendances Python et d'éventuels secrets copiés dedans.</li>
<li><b>SAST = analyse sans bouger, DAST = crash test en conditions réelles</b> : XSS, CSRF, en-têtes manquants, contournement d'authentification n'apparaissent que quand l'application tourne. Dans la pipeline : l'application démarre dans un conteneur, ZAP l'attaque, le rapport HTML est gardé en artefact.</li></ul>
<h3>Durcir l'image au build</h3>
<div class="tbl"><table><tr><th>Mesure</th><th>Pourquoi</th></tr>
<tr><td>Image <b>minimale</b> (slim, alpine, distroless) et <b>multi-stage</b></td><td>Moins de paquets = moins de surface d'attaque. L'image de build est « la forge » (compilateurs, outils) ; l'image finale est « le fourreau » : juste le runtime et l'application, sans outils ni shell</td></tr>
<tr><td>Utilisateur <b>non-root</b> (<code>USER appuser</code>)</td><td>Éviter l'escalade de privilèges</td></tr>
<tr><td><code>--cap-drop=ALL</code>, système de fichiers <b>read-only</b>, <code>--pids-limit</code></td><td>Retirer les droits inutiles, empêcher l'écriture et les <i>fork bombs</i></td></tr>
<tr><td>Pas de secret dans le Dockerfile</td><td>Il resterait dans l'image : utiliser les secrets de BuildKit</td></tr></table></div>`},
{t:'Supply chain : ne pas faire confiance à n\'importe quel dépôt',h:`
<p>Une <b>attaque de la chaîne d'approvisionnement</b> passe par ce que vous importez : une bibliothèque, une action GitHub, une image Docker. Étoiles, forks et historique de commits se fabriquent à bas prix : un dépôt populaire n'est pas forcément sûr.</p>
<div class="tbl"><table><tr><th>Réflexe</th><th>En pratique</th></tr>
<tr><td>Regarder la vie du projet</td><td>Commits récents, contributeurs variés, issues ouvertes <b>et résolues</b>, releases régulières. 2 000 étoiles mais aucune vraie issue ni PR extérieure : drapeau rouge</td></tr>
<tr><td>Auditer les mainteneurs</td><td>Ancienneté et activité des comptes</td></tr>
<tr><td>Préférer les releases</td><td>Versions taguées avec changelog, idéalement <b>signées</b> (Sigstore, cosign)</td></tr>
<tr><td>Scanner avant d'intégrer</td><td>Trivy ou Grype sur l'image, les dépendances, les binaires</td></tr>
<tr><td>Lire le code, au moins vite</td><td>Scripts d'installation (<code>curl | bash</code> = danger), appels réseau suspects</td></tr>
<tr><td>Se méfier du <b>typosquatting</b></td><td><code>reqeusts</code> au lieu de <code>requests</code> : paquets empoisonnés sur pip, npm, faux dépôts GitHub</td></tr>
<tr><td><b>Geler les versions</b></td><td>Versions fixes, jamais <code>latest</code>, fichiers de verrouillage</td></tr></table></div>
<pre><code># Dangereux : suit la branche, qui peut changer demain
- uses: aquasecurity/trivy-action@master
# Sûr : version épinglée
- uses: aquasecurity/trivy-action@0.28.0</code></pre>
<div class="tip">Niveau avancé : produire un <b>SBOM</b> (la liste de tous les composants du logiciel) et le suivre avec Dependency-Track ou OWASP Dependency-Check.</div>`}
],
cards:[
['Que signifie API ?','<i>Application Programming Interface</i> : une interface (un contrat) entre deux applications.'],
['Pourquoi dit-on que <code>random</code> est une « petite API locale » ?','On lui demande un service (randint, choice) sans savoir comment il est codé, et il répond. Une API web fait pareil, mais le service est hébergé ailleurs.'],
['Dans l\'analogie du restaurant, qui joue le rôle de l\'API ?','Le <b>serveur</b> : il prend la commande du client et rapporte le plat préparé en cuisine (le back-end).'],
['Que doit indiquer une bonne documentation d\'API ?','Endpoints, méthode HTTP, paramètres (format, obligatoire, valeur par défaut), format de réponse, authentification (clé).'],
['API REST : que veut dire « stateless » ?','Chaque requête contient tout ce qu\'il faut : le serveur ne garde pas d\'état de session entre deux requêtes.'],
['Qu\'est-ce qu\'un webhook ?','Une API événementielle : le service appelle <b>votre</b> URL quand un événement se produit.'],
['API WebSocket : pour quoi faire ?','Communication bidirectionnelle en temps réel (chat, jeux en ligne).'],
['À quoi sert <code>pip</code> ?','Le gestionnaire de paquets Python : il installe les bibliothèques publiées sur PyPI.'],
['Créer et activer un venv sous Windows ?','<code>python -m venv venv</code> puis <code>venv\\Scripts\\activate</code>.'],
['Installer les dépendances d\'un projet Python ?','<code>pip install -r requirements.txt</code>'],
['Appeler une API en Python ?','<code>r = requests.get(url, timeout=5)</code> puis <code>r.status_code</code> et <code>r.json()</code>.'],
['Rôle de <code>raise_for_status()</code> ?','Lever une exception si la réponse est une erreur HTTP (4xx ou 5xx).'],
['Pourquoi <code>defer</code> sur la balise script ?','Le script s\'exécute après le chargement du HTML : les éléments existent quand on les sélectionne.'],
['<code>const</code> ou <code>let</code> ?','<code>const</code> si la variable ne sera pas réassignée, <code>let</code> si elle change. Éviter <code>var</code>.'],
['<code>null</code> vs <code>undefined</code> ?','<code>null</code> : absence volontaire de valeur. <code>undefined</code> : variable jamais affectée.'],
['Écrire « Pikachu niveau 12 » avec un gabarit ?','<code>`${nom} niveau ${niveau}`</code> entre backticks.'],
['<code>5 == "5"</code> et <code>5 === "5"</code> ?','<code>true</code> (conversion de type) et <code>false</code> (types différents). Toujours utiliser <code>===</code>.'],
['Équivalents JS de <code>and</code>, <code>or</code>, <code>not</code> ?','<code>&amp;&amp;</code>, <code>||</code>, <code>!</code>'],
['Comment lire <code>(x) =&gt; { ... }</code> ?','« reçoit x et fait … » : une fonction fléchée.'],
['<code>for...of</code> vs <code>for...in</code> ?','<code>of</code> : les valeurs du tableau. <code>in</code> : les clés (index).'],
['Longueur d\'un tableau / ajouter un élément en JS ?','<code>tab.length</code> et <code>tab.push(x)</code>.'],
['Que renvoie <code>map</code> ?','Un nouveau tableau de même taille, chaque élément transformé.'],
['Que renvoie <code>filter</code> ?','Un nouveau tableau avec seulement les éléments qui passent le test.'],
['Que renvoie <code>forEach</code> ?','Rien (<code>undefined</code>) : il sert à agir sur chaque élément.'],
['Objet ↔ texte JSON en JS ?','<code>JSON.stringify(obj)</code> et <code>JSON.parse(texte)</code>.'],
['Qu\'est-ce que le DOM ?','<i>Document Object Model</i> : la page HTML sous forme d\'arbre d\'objets manipulable en JavaScript.'],
['Sélectionner l\'élément d\'id <code>info</code> ?','<code>document.querySelector("#info")</code>'],
['Réagir au clic sur un bouton ?','<code>bouton.addEventListener("click", () =&gt; { ... })</code>'],
['Pourquoi préférer <code>textContent</code> à <code>innerHTML</code> ?','<code>innerHTML</code> interprète le HTML : une donnée non fiable peut injecter un script (XSS).'],
['Que renvoie <code>fetch()</code> ?','Une promesse de réponse (Response). Il faut ensuite <code>await reponse.json()</code>.'],
['<code>fetch</code> échoue-t-il sur un 404 ?','Non : il faut tester <code>reponse.ok</code> ou <code>reponse.status</code>.'],
['À quoi servent <code>async</code> / <code>await</code> ?','Écrire du code asynchrone qui se lit de haut en bas : <code>await</code> attend une promesse sans bloquer la page.'],
['Pourquoi passer par son back-end pour appeler TMDB ?','Pour garder la clé d\'API secrète côté serveur (et filtrer, éviter CORS, mettre en cache).'],
['Qu\'est-ce que CORS ?','Règle du navigateur qui bloque la lecture d\'une réponse d\'un autre domaine si ce serveur ne l\'autorise pas.'],
['Structure d\'un JWT ?','<code>en-tête.contenu.signature</code>, encodés en Base64URL ; signé, pas chiffré.'],
['Comment envoie-t-on un JWT ?','En-tête <code>Authorization: Bearer &lt;jeton&gt;</code> à chaque requête.'],
['Règles métier de l\'API Banque ?','Solde jamais négatif, montant strictement positif, historique des opérations, données en JSON.'],
['Les rôles de HTML, CSS et JavaScript ?','HTML : le contenu. CSS : l’apparence. JavaScript : le comportement (réagir, calculer, charger des données).'],
['Comment ouvrir la console du navigateur ?','<kbd>F12</kbd> (ou clic droit → Inspecter), onglet Console.'],
['À quoi sert <code>//</code> en JavaScript ?','À écrire un commentaire, ignoré par l’ordinateur.'],
['Que veut dire <code>=</code> dans <code>let age = 19;</code> ?','« Ranger 19 dans la variable age ». Ce n’est pas une égalité de maths.'],
['Que donne <code>"Bonjour " + "Lina"</code> ?','<code>"Bonjour Lina"</code> : le + colle deux textes.'],
['Quelle méthode HTTP pour <b>lire</b> des données ? pour en <b>créer</b> ?','<code>GET</code> pour lire (Read), <code>POST</code> pour créer (Create).'],
['PUT ou PATCH : quelle différence ?','<code>PUT</code> remplace la ressource entière ; <code>PATCH</code> ne modifie qu\'une partie (un seul champ).'],
['Que signifient les codes 200, 201, 400, 404 et 500 ?','200 OK · 201 Created (ressource créée) · 400 Bad Request (demande mal formée) · 404 Not Found · 500 erreur serveur.'],
['Dans Flask, à quoi servent <code>render_template</code> et <code>jsonify</code> ?','<code>render_template</code> renvoie une page HTML du dossier <code>templates/</code> ; <code>jsonify</code> renvoie des données JSON (une route API).'],
['Où ranger les fichiers d\'un projet Flask ?','<code>app.py</code> à la racine, les pages HTML dans <code>templates/</code>, le CSS, le JS et les images dans <code>static/</code>.'],
['Qu\'est-ce qu\'une donnée <b>persistante</b> ?','Une donnée qui reste après l\'arrêt du programme, car elle est enregistrée sur disque (base de données), contrairement à une variable en RAM.'],
['Table, colonne, ligne : que représente chacune ?','Table = une feuille Excel ; colonne = une information (titre, note) ; ligne = un enregistrement (un jeu).'],
['À quoi sert une <b>clé primaire</b> ?','À identifier chaque ligne de manière unique (souvent <code>id INTEGER PRIMARY KEY</code>). Deux jeux peuvent avoir le même titre, jamais le même id.'],
['À quoi sert une <b>clé étrangère</b> (FOREIGN KEY) ?','À relier deux tables : <code>jeux.utilisateur_id</code> contient l\'<code>id</code> d\'une ligne de <code>utilisateurs</code>.'],
['SQLite ou MySQL : la différence principale ?','SQLite = la base est un simple fichier lu directement par l\'application ; MySQL = un serveur auquel les applications se connectent (multi-utilisateurs, permissions).'],
['Les 4 opérations CRUD en SQL ?','Create = <code>INSERT INTO</code> · Read = <code>SELECT</code> · Update = <code>UPDATE … SET</code> · Delete = <code>DELETE FROM</code>.'],
['Afficher les 5 jeux les mieux notés ?','<code>SELECT * FROM jeux_video ORDER BY note DESC LIMIT 5;</code>'],
['Pourquoi le WHERE est-il vital dans UPDATE et DELETE ?','Sans WHERE, la commande s\'applique à <b>toutes</b> les lignes : toutes les notes changent, ou la table est vidée.'],
['Que font <code>JOIN</code> et <code>ON</code> ?','<code>JOIN</code> rassemble les informations de plusieurs tables ; <code>ON</code> dit comment les lignes correspondent (<code>jeux.utilisateur_id = utilisateurs.id</code>).'],
['Pourquoi écrire <code>WHERE titre = ?</code> plutôt que coller la valeur dans la requête ?','Requête paramétrée : la valeur ne peut pas modifier la requête. Coller la valeur ouvre une <b>injection SQL</b>.'],
['Qu\'est-ce qu\'un <b>conteneur</b> (container) ?','Une boîte qui contient l\'application et ses dépendances, isolée du reste du système. Elle tourne de la même façon partout.'],
['Image ou conteneur ?','L\'<b>image</b> est le plan (le « blueprint »), le <b>conteneur</b> est une instance de cette image en fonctionnement.'],
['Le trajet Dockerfile → … ?','Dockerfile <b>→ build →</b> image <b>→ run →</b> conteneur(s).'],
['VM ou conteneur : la différence clé ?','Une VM embarque un système invité complet au-dessus d\'un hyperviseur ; les conteneurs partagent le noyau de l\'hôte via le Docker Daemon. Ils sont plus légers et démarrent en secondes.'],
['Rôle de <code>FROM</code>, <code>COPY</code>, <code>RUN</code>, <code>CMD</code> ?','FROM = image de base · COPY = copier des fichiers · RUN = lancer une commande pendant la construction · CMD = lancer l\'application au démarrage.'],
['Que fait <code>docker run -p 5000:3234 ma_super_app</code> ?','Lance un conteneur depuis l\'image <code>ma_super_app</code> en reliant le port 5000 de l\'hôte au port 3234 du conteneur (hôte:conteneur).'],
['<code>docker ps</code> et <code>docker ps -a</code> ?','Lister les conteneurs qui tournent ; avec <code>-a</code>, tous les conteneurs, même arrêtés.'],
['Pourquoi un volume ?','Un conteneur est éphémère : sans volume, ses données disparaissent avec lui. Le volume les stocke sur le disque de l\'hôte.'],
['Syntaxe d\'un volume avec <code>docker run</code> ?','<code>-v /chemin/hote:/chemin/container</code> (dossier de l\'hôte) ou <code>-v nom-volume:/chemin/container</code> (volume nommé).'],
['À quoi sert Docker Compose ?','À décrire et lancer plusieurs conteneurs (front, back, base…) avec un seul fichier <code>docker-compose.yml</code> et une seule commande : <code>docker compose up</code>.'],
['<code>image:</code> ou <code>build:</code> dans Compose ?','<code>image:</code> = une image toute faite (nginx, mysql) ; <code>build:</code> = une image construite à partir de votre Dockerfile, pour votre code.'],
['Les 5 commandes Compose ?','<code>up</code> lancer · <code>up -d</code> en arrière-plan · <code>up --build</code> reconstruire · <code>logs</code> voir les logs · <code>down</code> arrêter.'],
['Pourquoi Flask doit écouter sur <code>0.0.0.0</code> dans un conteneur ?','Avec <code>127.0.0.1</code>, il n\'accepte que les connexions venant de l\'intérieur du conteneur : le navigateur de l\'hôte ne l\'atteint jamais.'],
['À quoi sert <code>.dockerignore</code> ?','Il liste ce qui ne doit pas être copié dans l\'image : <code>.venv</code>, <code>__pycache__</code>, <code>.git</code>, <code>.env</code>, la base de données… Image plus légère, et pas de secret embarqué.'],
['CI et CD ?','CI (intégration continue) : tester et valider le code automatiquement à chaque push. CD (déploiement continu) : livrer automatiquement si tous les tests passent.'],
['Quand une pipeline CI/CD se déclenche-t-elle ?','Sur un <code>git push</code>, à la création d\'une pull request, ou lors d\'un merge sur main.'],
['Fail fast ?','Si une étape échoue, tout s\'arrête : on ne construit pas sur une base instable et on ne déploie jamais du code non validé.'],
['Shift left ?','Déplacer la sécurité au début : détecter tôt, corriger moins cher (environ 30 fois moins qu\'en production).'],
['Où se range un workflow GitHub Actions ?','Dans <code>.github/workflows/nom.yml</code>, à la racine du dépôt.'],
['À quoi sert <code>needs</code> dans un workflow ?','À faire dépendre un job d\'un autre : il n\'attend que la réussite du job cité. C\'est ce qui enchaîne les contrôles (fail fast).'],
['Où mettre un token Docker Hub pour la CI ?','Dans Settings → Secrets and variables → Actions, puis <code>&#36;{{ secrets.DOCKERHUB_TOKEN }}</code> dans le YAML. Jamais en clair.'],
['Gitleaks ?','Scanner de secrets (secrets scanning) : il cherche les clés et mots de passe dans le code et dans tout l\'historique Git.'],
['SAST, SCA, DAST ?','SAST : analyse du code sans l\'exécuter (Bandit). SCA : CVE des dépendances (pip-audit, Dependabot). DAST : attaque de l\'application qui tourne (OWASP ZAP).'],
['Scan d\'image pré-build et post-build ?','Pré-build : l\'image de base seule (Trivy sur <code>python:3.11-slim</code>). Post-build : l\'image finale, avec notre code et nos dépendances.'],
['Multi-stage : la forge et le fourreau ?','L\'image de build contient tous les outils (la forge) ; l\'image finale ne garde que le runtime et l\'application, sans outils ni shell (le fourreau).'],
['Pourquoi épingler <code>@0.28.0</code> plutôt que <code>@master</code> ?','<code>@master</code> suit une branche qui peut changer (ou être piégée) ; une version fixe donne toujours le même code. Même règle : jamais <code>latest</code>.'],
['Typosquatting ?','Publier un paquet au nom presque identique (<code>reqeusts</code>) pour piéger une faute de frappe dans <code>pip install</code>.']
],
quiz:[
{q:'Qu\'est-ce qu\'une API ?',o:['Un langage de programmation','Une interface qui permet à deux applications de communiquer','Une base de données','Un serveur web'],a:[1],e:'Application Programming Interface : un contrat d\'échange entre deux logiciels.'},
{q:'Dans l\'analogie du restaurant, le chef en cuisine représente…',o:['Le client','L\'API','Le back-end (serveur, base de données)','Le navigateur'],a:[2],e:'Le serveur de salle est l\'API, le chef est le back-end qui fait le travail.'},
{q:'Une appli météo affiche la température. Où est-elle mesurée ?',o:['Par le téléphone','Par un serveur météo, interrogé via une API','Par le navigateur','Par le DNS'],a:[1],e:'L\'appli envoie une requête à l\'API ; le serveur météo répond.'},
{q:'Quelles API sont des API web REST ? (plusieurs réponses)',o:['API GitHub','Le module random','API Twitter','NumPy'],a:[0,2],e:'random et NumPy sont des API de bibliothèque, locales.'},
{q:'Quel type d\'API convient à un chat en temps réel ?',o:['GraphQL','WebSocket','Bibliothèque','Bas niveau'],a:[1],e:'WebSocket : connexion bidirectionnelle maintenue ouverte.'},
{q:'Un webhook est une API…',o:['de bas niveau','événementielle : le service appelle votre URL','privée','de streaming vidéo'],a:[1],e:'C\'est le service qui vous notifie quand un événement se produit.'},
{q:'Dans une doc d\'API, timezone a pour défaut GMT et n\'est pas obligatoire. Que se passe-t-il si on ne l\'envoie pas ?',o:['Erreur 400','Les heures sont en GMT','Les heures sont en heure locale','La requête est ignorée'],a:[1],e:'Un paramètre facultatif prend sa valeur par défaut.'},
{q:'Quelle commande installe toutes les dépendances listées d\'un projet ?',o:['pip install requirements.txt','pip install -r requirements.txt','python requirements.txt','apt install -r requirements.txt'],a:[1],e:'-r lit la liste dans le fichier.'},
{q:'À quoi sert un environnement virtuel (venv) ?',o:['Accélérer Python','Isoler les dépendances d\'un projet','Chiffrer le code','Lancer une machine virtuelle'],a:[1],e:'Chaque projet a ses propres versions de bibliothèques.'},
{q:'Que vaut r.json() après r = requests.get("https://catfact.ninja/fact") ?',o:['Une chaîne de caractères JSON','Un dictionnaire Python','Un objet Response','Le code HTTP'],a:[1],e:'.json() convertit le corps JSON en objets Python (dict, list…).'},
{q:'Pourquoi passer timeout=5 à requests.get ?',o:['Pour limiter la taille de la réponse','Pour ne pas attendre indéfiniment si le serveur ne répond pas','Pour réessayer 5 fois','C\'est obligatoire'],a:[1],e:'Sans timeout, un serveur muet bloque le programme.'},
{q:'Où ranger la clé TMDB d\'un projet Flask ?',o:['Dans app.py','Dans le JavaScript du front','Dans une variable d\'environnement (.env non versionné, secret GitHub en CI)','Dans le README'],a:[2],e:'Lue avec os.getenv("TMDB_API_KEY"), jamais en clair dans le code.'},
{q:'Que fait l\'attribut defer de la balise <script> ?',o:['Il désactive le script','Il exécute le script après l\'analyse du HTML','Il charge le script plus vite','Il exécute le script deux fois'],a:[1],e:'Sans defer, le script peut s\'exécuter avant que les éléments existent.'},
{q:'Où voir le résultat de console.log() ?',o:['Dans la page','Dans la console des outils de développement (F12)','Dans une fenêtre pop-up','Dans le terminal Python'],a:[1],e:'alert() ouvre une fenêtre ; console.log écrit dans la console.'},
{q:'Que affiche ce code ?',code:'console.log(5 == "5");\nconsole.log(5 === "5");',o:['true true','false false','true false','false true'],a:[2],e:'== convertit "5" en nombre ; === compare aussi le type.'},
{q:'Quelle déclaration provoque une erreur ?',code:'const nom = "Pikachu";\nlet niveau = 12;\nniveau = 13;\nnom = "Raichu";',o:['let niveau = 12;','niveau = 13;','nom = "Raichu";','Aucune'],a:[2],e:'Une variable const ne peut pas être réassignée (TypeError).'},
{q:'Quelle valeur représente une absence VOLONTAIRE de valeur ?',o:['undefined','null','0','""'],a:[1],e:'undefined = jamais affectée ; null = vide exprès.'},
{q:'Quel est l\'équivalent JavaScript de la f-string Python f"Niveau {n}" ?',o:['"Niveau {n}"','\'Niveau ${n}\'','`Niveau ${n}`','f"Niveau {n}"'],a:[2],e:'Le gabarit s\'écrit entre backticks ; entre guillemets simples, ${n} reste du texte.'},
{q:'Pourquoi ce code plante-t-il ?',code:'const message = "Bonjour"\n[1, 2, 3].forEach((n) => console.log(n))',o:['forEach n\'existe pas','Sans point-virgule, JavaScript lit "Bonjour"[1, 2, 3].forEach','const est interdit','Les flèches sont mal écrites'],a:[1],e:'La ligne commençant par [ est collée à la précédente : mettre un ; après "Bonjour".'},
{q:'Que affiche ce code ?',code:'let niveau = 7;\nwhile (niveau < 10) {\n  niveau++;\n}\nconsole.log(niveau);',o:['7','9','10','11'],a:[2],e:'La boucle s\'arrête quand niveau vaut 10.'},
{q:'Que affiche ce code ?',code:'const t = ["a", "b", "c"];\nfor (const x in t) {\n  console.log(x);\n}',o:['a b c','0 1 2','undefined','Erreur'],a:[1],e:'for...in parcourt les clés (index) ; for...of donnerait a b c.'},
{q:'Que vaut noms ?',code:'const equipe = [{nom: "Pikachu", niveau: 12}, {nom: "Bulbizarre", niveau: 8}];\nconst noms = equipe.map((p) => p.nom);',o:['["Pikachu", "Bulbizarre"]','"Pikachu"','[12, 8]','undefined'],a:[0],e:'map renvoie un nouveau tableau avec la valeur transformée de chaque élément.'},
{q:'Combien d\'éléments dans forts ?',code:'const niveaux = [12, 8, 15, 3];\nconst forts = niveaux.filter((n) => n >= 10);',o:['1','2','3','4'],a:[1],e:'12 et 15 passent le test.'},
{q:'Que renvoie forEach ?',o:['Un nouveau tableau','Le premier élément','undefined','Le nombre d\'éléments'],a:[2],e:'forEach sert à agir ; pour obtenir un tableau, utiliser map ou filter.'},
{q:'Comment accéder à la première attaque ?',code:'const pokemon = { nom: "Pikachu", attaques: ["Éclair", "Vive-Attaque"] };',o:['pokemon.attaques(0)','pokemon.attaques[0]','pokemon[attaques][0]','pokemon->attaques[0]'],a:[1],e:'Notation point pour la propriété, crochets pour l\'index.'},
{q:'Quelle instruction sélectionne <p id="info"> ?',o:['document.querySelector("info")','document.querySelector(".info")','document.querySelector("#info")','document.getElement("info")'],a:[2],e:'# pour un id, . pour une classe.'},
{q:'Quel est le bug ?',code:'function afficherInfo() {\n  info.textContent = "Pikachu !";\n}\nbouton.addEventListener("click", afficherInfo());',o:['Il manque async','afficherInfo() est appelée tout de suite au lieu d\'être passée','textContent n\'existe pas','click doit être en majuscules'],a:[1],e:'Il faut passer la fonction : addEventListener("click", afficherInfo).'},
{q:'Afficher dans la page le nom d\'un Pokémon reçu d\'une API : quel choix est le plus sûr ?',o:['element.innerHTML = nom','element.textContent = nom','document.write(nom)','eval(nom)'],a:[1],e:'textContent n\'interprète pas le HTML : pas d\'injection de script (XSS).'},
{q:'Quel événement déclencher pour afficher une image au survol d\'un bouton ?',o:['click','mouseover','submit','load'],a:[1],e:'mouseover à l\'entrée du pointeur, mouseout à la sortie.'},
{q:'Pourquoi deux await ?',code:'const reponse = await fetch(url);\nconst pokemon = await reponse.json();',o:['C\'est une erreur, un seul suffit','fetch attend la réponse, puis .json() attend la lecture et la conversion du corps','Pour réessayer en cas d\'échec','Pour appeler l\'API deux fois'],a:[1],e:'fetch et .json() renvoient chacun une promesse.'},
{q:'PokéAPI renvoie 404 pour un nom inconnu. Que fait await fetch(url) ?',o:['Il lève une exception','Il renvoie une réponse avec ok === false et status 404','Il renvoie null','Il boucle'],a:[1],e:'fetch n\'échoue que sur une erreur réseau : tester reponse.ok.'},
{q:'Le mot-clé await peut s\'utiliser…',o:['partout','dans une fonction déclarée async (ou au niveau d\'un module)','seulement dans une boucle','seulement avec setTimeout'],a:[1],e:'async function … { await … }'},
{q:'Pourquoi appeler TMDB depuis Flask plutôt que depuis le JavaScript du navigateur ? (plusieurs réponses)',o:['Pour cacher la clé d\'API','Pour éviter les blocages CORS','Parce que JavaScript ne sait pas faire de requêtes','Pour filtrer et mettre en cache les données'],a:[0,1,3],e:'JavaScript sait appeler une API (fetch), mais tout code front est lisible par l\'utilisateur.'},
{q:'Quelle route Flask renvoie le détail d\'un film ?',o:['GET /movies/<id>','POST /movies/<id>','GET /favorites','DELETE /movies'],a:[0],e:'GET pour lire une ressource identifiée par son id ; POST /favorites ajoute un favori.'},
{q:'API Banque : un retrait de 50 € sur un compte à 30 €. Réponse attendue ?',o:['200 et solde -20','400 (ou 422) avec un message : solde insuffisant','201','500'],a:[1],e:'Règle : le solde ne peut pas être négatif ; on valide et on refuse avec une erreur client.'},
{q:'Que contient la troisième partie d\'un JWT ?',o:['Le mot de passe','La signature','La date du jour','L\'adresse IP'],a:[1],e:'en-tête.contenu.signature ; la signature prouve que le jeton n\'a pas été modifié.'},
{q:'Le contenu (payload) d\'un JWT est…',o:['chiffré','seulement encodé en Base64URL, lisible par tous','haché','compressé'],a:[1],e:'Jamais de donnée sensible dedans.'},
{q:'Une requête vers une route protégée arrive sans jeton valide. Code HTTP ?',o:['200','301','401','404'],a:[2],e:'401 Unauthorized : authentification absente ou invalide.'},
{lv:1,q:'Quel langage rend une page interactive (réagir à un clic, calculer) ?',o:['HTML','CSS','JavaScript','SQL'],a:[2],e:'HTML donne le contenu, CSS l’apparence, JavaScript le comportement.'},
{lv:1,q:'Quelle touche ouvre les outils de développement (et la console) ?',o:['F5','F12','Échap','Ctrl + S'],a:[1],e:'F12, puis l’onglet Console.'},
{lv:1,q:'Que affiche ce code ?',code:'console.log(10 + 5);',o:['10 + 5','105','15','Rien'],a:[2],e:'Sans guillemets, + additionne deux nombres.'},
{lv:1,q:'Que affiche ce code ?',code:'console.log("10" + "5");',o:['15','105','10 + 5','Erreur'],a:[1],e:'Entre guillemets ce sont des textes : + les colle bout à bout.'},
{lv:1,q:'Comment écrire un texte en JavaScript ?',o:['Bonjour','"Bonjour"','(Bonjour)','{Bonjour}'],a:[1],e:'Un texte se met entre guillemets.'},
{lv:1,q:'Que vaut age à la fin ?',code:'let age = 19;\nage = age + 1;',o:['19','20','191','Erreur'],a:[1],e:'On reprend l’ancienne valeur (19) et on ajoute 1.'},
{lv:1,q:'À quoi sert // dans le code ?',o:['À diviser','À écrire un commentaire ignoré par l’ordinateur','À créer une variable','À afficher un message'],a:[1],e:'Les commentaires sont des notes pour les humains.'},
{lv:1,q:'La console affiche « ReferenceError: prenom is not defined ». La cause la plus probable ?',o:['L’ordinateur est en panne','La variable n’existe pas : faute de frappe ou guillemets oubliés','Il manque une image','Le site est hors ligne'],a:[1],e:'JavaScript ne connaît pas ce nom : il faut créer la variable ou mettre le texte entre guillemets.'},
{lv:1,q:'Que affiche ce code ?',code:'let note = 8;\nif (note >= 10) {\n  console.log("Validé");\n} else {\n  console.log("À retravailler");\n}',o:['Validé','À retravailler','Les deux','Rien'],a:[1],e:'8 n’est pas ≥ 10 : on passe dans le else.'},
{lv:1,q:'Quelle méthode HTTP utiliser pour afficher la liste des Pokémon favoris ?',o:['GET','POST','PUT','DELETE'],a:[0],e:'Lire des données = GET (le R de CRUD).'},
{lv:1,q:'Quelle méthode HTTP utiliser pour ajouter un nouveau favori ?',o:['GET','POST','PATCH','DELETE'],a:[1],e:'Créer une ressource = POST ; le serveur répond souvent 201 Created.'},
{lv:2,q:'On veut modifier seulement le surnom d\'un favori. Quelle méthode est la plus adaptée ?',o:['PUT','PATCH','POST','GET'],a:[1],e:'PATCH modifie une partie ; PUT remplacerait l\'objet entier.'},
{lv:1,q:'On demande un Pokémon qui n\'existe pas. Quel code de statut le serveur doit-il renvoyer ?',o:['200','201','404','500'],a:[2],e:'404 Not Found : la ressource demandée n\'existe pas.'},
{lv:2,q:'Le serveur Flask plante à cause d\'un bug dans le code. Quel code de statut reçoit le navigateur ?',o:['400','404','500','201'],a:[2],e:'5xx = erreur côté serveur. 4xx = erreur du client.'},
{lv:2,q:'Dans Flask, que fait <code>@monSite.route("/pokeapi/api")</code> ?',o:['Elle appelle l\'API PokéAPI','Elle associe l\'URL /pokeapi/api à la fonction Python juste en dessous','Elle crée une table','Elle lance le serveur'],a:[1],e:'Une route associe une URL à une fonction ; la fonction renvoie la réponse.'},
{lv:1,q:'Pourquoi a-t-on besoin d\'une base de données plutôt que d\'une liste Python ?',o:['Parce que Python ne sait pas gérer les listes','Parce que les variables sont en RAM et disparaissent à l\'arrêt du programme','Parce que les listes sont limitées à 10 éléments','Parce que le HTML ne lit pas Python'],a:[1],e:'Une base de données rend les données persistantes : elles restent après l\'arrêt.'},
{lv:1,q:'Dans une table, que représente une ligne ?',o:['Une information, comme le titre','Un enregistrement, comme un jeu','La clé primaire','Une base de données'],a:[1],e:'Ligne = un enregistrement ; colonne = une information.'},
{lv:2,q:'Quel est le rôle de la clé primaire ?',o:['Chiffrer la table','Identifier chaque ligne de manière unique','Relier deux tables','Trier les résultats'],a:[1],e:'Deux jeux peuvent avoir le même titre, jamais le même id.'},
{lv:2,q:'Quel avantage a MySQL sur SQLite ?',o:['Rien à installer','Un seul fichier suffit','Écritures simultanées et gestion des permissions','Pas de configuration'],a:[2],e:'MySQL est un serveur : plusieurs applications écrivent en même temps, avec des utilisateurs et des droits. SQLite tient dans un fichier, plus simple mais limité.'},
{lv:2,q:'Quel type SQL choisir pour stocker le titre d\'un jeu ?',o:['INT','VARCHAR(100)','DATE','DECIMAL(4,1)'],a:[1],e:'Un texte de longueur limitée : VARCHAR(100).'},
{lv:2,q:'Quelle requête affiche uniquement les jeux « En cours » ?',o:['SELECT * FROM jeux_video ORDER BY statut;','SELECT * FROM jeux_video WHERE statut = \'En cours\';','SELECT statut FROM jeux_video;','UPDATE jeux_video SET statut = \'En cours\';'],a:[1],e:'WHERE filtre les lignes. Le texte est entre apostrophes.'},
{lv:2,q:'Comment afficher les jeux du mieux noté au moins bien noté ?',o:['ORDER BY note ASC','ORDER BY note DESC','WHERE note DESC','SORT BY note'],a:[1],e:'DESC = décroissant, ASC = croissant (par défaut).'},
{lv:3,q:'Que fait <code>UPDATE jeux_video SET note = 100;</code> ?',o:['Met 100 au jeu d\'id 1','Ne fait rien sans WHERE','Met 100 à TOUS les jeux','Provoque une erreur de syntaxe'],a:[2],e:'Sans WHERE, la modification touche toutes les lignes. Toujours vérifier la condition.'},
{lv:3,q:'Quelle requête affiche le titre de chaque jeu avec le pseudo de son propriétaire ?',o:['SELECT titre, pseudo FROM jeux, utilisateurs;','SELECT jeux.titre, utilisateurs.pseudo FROM jeux JOIN utilisateurs ON jeux.utilisateur_id = utilisateurs.id;','SELECT * FROM jeux WHERE utilisateurs.pseudo;','SELECT titre FROM jeux FOREIGN KEY utilisateurs;'],a:[1],e:'JOIN relie les tables, ON donne la correspondance clé étrangère = clé primaire.'},
{lv:3,q:'Pourquoi écrire <code>execute("SELECT * FROM jeux WHERE titre = ?", (titre,))</code> plutôt qu\'une f-string ?',o:['C\'est plus rapide à taper','Pour éviter une injection SQL : la valeur ne peut pas modifier la requête','Parce que les f-strings n\'existent pas en Python','Pour trier les résultats'],a:[1],e:'Requête paramétrée : avec une f-string, un titre comme \' OR \'1\'=\'1 changerait la requête (injection SQL, OWASP A03).'},
{lv:1,q:'Quel problème Docker résout-il d\'abord ?',o:['Le code est trop lent','« Ça marche chez moi mais pas ailleurs » : versions de Python, librairies ou OS différents','Le manque de mémoire','Les bugs de syntaxe'],a:[1],e:'Le conteneur emporte l\'application et ses dépendances : elle s\'exécute pareil partout.'},
{lv:1,q:'Qu\'est-ce qu\'une image Docker ?',o:['Une capture d\'écran du conteneur','Le plan (modèle) à partir duquel on crée des conteneurs','Un conteneur arrêté','Un fichier docker-compose.yml'],a:[1],e:'L\'image est le blueprint ; le conteneur est une instance en fonctionnement.'},
{lv:1,q:'Dans l\'ordre, comment passe-t-on du Dockerfile au conteneur ?',o:['run puis build','build (image) puis run (conteneur)','push puis pull','compose puis build'],a:[1],e:'docker build fabrique l\'image, docker run lance un conteneur à partir de l\'image.'},
{lv:1,q:'Quelle instruction du Dockerfile choisit l\'image de base ?',o:['RUN','CMD','FROM','COPY'],a:[2],e:'FROM python:3.13.7-alpine : on part d\'une image qui contient déjà Python.'},
{lv:2,q:'Quelle différence entre RUN et CMD ?',o:['Aucune','RUN s\'exécute pendant la construction de l\'image, CMD au démarrage du conteneur','RUN lance l\'application, CMD installe les paquets','CMD s\'exécute pendant le build'],a:[1],e:'RUN pip install … construit l\'image ; CMD ["python3", "app/main.py"] lance l\'application.'},
{lv:2,q:'<code>docker run -p 8080:5000 monapp</code> : quelle adresse ouvrir dans le navigateur ?',o:['http://localhost:5000','http://localhost:8080','http://localhost:80','http://monapp:5000'],a:[1],e:'-p hôte:conteneur. 8080 est le port de votre PC, 5000 celui de l\'application dans le conteneur.'},
{lv:2,q:'Comment lister aussi les conteneurs arrêtés ?',o:['docker ps','docker ps -a','docker images','docker list --all'],a:[1],e:'docker ps ne montre que ceux qui tournent ; -a les montre tous.'},
{lv:2,q:'On supprime un conteneur lancé sans volume. Que deviennent les données écrites dedans ?',o:['Elles sont sauvegardées dans l\'image','Elles disparaissent','Elles vont sur Docker Hub','Elles restent dans le Dockerfile'],a:[1],e:'Un conteneur est jetable. Seul un volume conserve les données.'},
{lv:2,q:'Quelle option rend des données persistantes avec docker run ?',o:['-p 5000:5000','-it','-v /chemin/hote:/chemin/container','-d'],a:[2],e:'-v monte un dossier ou un volume ; -p publie un port, -it rend interactif, -d lance en arrière-plan.'},
{lv:2,q:'Que fait l\'option <code>-it</code> de docker run ?',o:['Elle installe les dépendances','Elle ouvre un terminal interactif pour « entrer » dans le conteneur','Elle publie un port','Elle crée un volume'],a:[1],e:'docker run -it ubuntu bash : on obtient un shell dans le conteneur.'},
{lv:2,q:'Dans un conteneur, Flask tourne avec <code>app.run(host="127.0.0.1")</code>. Que se passe-t-il depuis le navigateur de l\'hôte ?',o:['Ça marche normalement','La page ne répond pas : Flask n\'écoute que dans le conteneur','Erreur 404','Erreur 500'],a:[1],e:'Il faut host="0.0.0.0" dans le conteneur. Pour limiter l\'accès à votre PC, on publie le port avec -p 127.0.0.1:5000:5000.'},
{lv:3,q:'À quoi sert Docker Compose ?',o:['À construire une seule image plus vite','À gérer plusieurs conteneurs (front, back, base) avec un seul fichier','À remplacer le Dockerfile','À pousser sur GitHub'],a:[1],e:'Un fichier docker-compose.yml, une commande docker compose up, un réseau automatique entre les services.'},
{lv:3,q:'Dans docker-compose.yml, quand utiliser <code>build:</code> plutôt que <code>image:</code> ?',o:['Pour une base MySQL standard','Pour votre propre code, construit à partir de votre Dockerfile','Jamais','Pour publier un port'],a:[1],e:'image: nginx = toute faite ; build: ./web = construite depuis votre Dockerfile, avec vos dépendances.'},
{lv:3,q:'Quelles sont des bonnes pratiques Docker Compose vues en cours ?',o:['Mettre les mots de passe en clair dans le YAML','Utiliser .env pour les secrets et nommer les volumes','Exposer tous les ports pour faciliter les tests','Utiliser depends_on et versionner le fichier dans Git'],a:[1,3],e:'Secrets dans .env (ignoré par Git), volumes nommés, ports exposés seulement si nécessaire, depends_on, fichier versionné.'},
{lv:3,q:'Que fait <code>docker compose up -d --build</code> ?',o:['Supprime les conteneurs','Reconstruit les images puis lance les services en arrière-plan','Affiche les logs','Arrête les services'],a:[1],e:'--build reconstruit (après une modification du code), -d rend la main au terminal.'},
{lv:3,q:'Pourquoi copier <code>requirements.txt</code> et lancer <code>pip install</code> AVANT <code>COPY . .</code> ?',o:['C\'est obligatoire, sinon erreur','Pour profiter du cache : tant que requirements.txt ne change pas, Docker ne réinstalle pas les dépendances','Pour que l\'image soit plus lourde','Pour lancer l\'application plus tôt'],a:[1],e:'Chaque instruction est une couche mise en cache. Modifier le code n\'invalide que les couches suivantes.'},
{lv:1,q:'Que signifie CI dans CI/CD ?',o:['Contrôle Interne','Intégration Continue','Code Isolé','Conteneur Intégré'],a:[1],e:'Intégration continue : le code est testé et validé automatiquement à chaque push.'},
{lv:1,q:'Dans une pipeline, Flake8 échoue. Que se passe-t-il ?',o:['Les étapes suivantes tournent quand même','Tout s\'arrête : fail fast','Le code est déployé avec un avertissement','Flake8 se relance seul'],a:[1],e:'Fail fast : on ne construit pas sur une base instable.'},
{lv:1,q:'Qu\'est-ce que le « shift left » ?',o:['Déplacer la sécurité en fin de projet','Détecter les failles le plus tôt possible, à chaque commit','Déployer plus souvent','Passer de Python à JavaScript'],a:[1],e:'Plus une faille est trouvée tôt, moins elle coûte à corriger.'},
{lv:1,q:'Quels événements peuvent déclencher une pipeline ? (plusieurs réponses)',o:['git push','Création d\'une pull request','Ouverture de VS Code','Merge sur main'],a:[0,1,3],e:'Ce sont les déclencheurs vus en cours (on: push, pull_request…).'},
{lv:2,q:'Où GitHub cherche-t-il les workflows ?',o:['À la racine, dans ci.yml','Dans .github/workflows/','Dans .git/hooks/','Dans Settings → Actions'],a:[1],e:'Chaque fichier .yml de .github/workflows/ est un workflow.'},
{lv:2,q:'Comment faire attendre le job « build » jusqu\'à la réussite du job « tests » ?',o:['after: tests','needs: tests','depends: tests','wait: tests'],a:[1],e:'needs crée la dépendance ; on peut ajouter if: success().'},
{lv:2,q:'Pourquoi chaque job refait-il un actions/checkout ?',o:['Par habitude','Chaque job tourne sur un runner neuf et éphémère, sans les fichiers des autres jobs','Pour télécharger Docker','Pour lancer Gitleaks'],a:[1],e:'Les runners sont éphémères ; pour partager un fichier, on passe par les artefacts.'},
{lv:2,q:'Quelle est la bonne façon d\'utiliser un token Docker Hub dans un workflow ?',o:['Le copier dans le YAML','Le mettre dans un fichier token.txt commité','Le stocker dans les secrets GitHub et écrire &#36;{{ secrets.DOCKERHUB_TOKEN }}','Le passer en commentaire'],a:[2],e:'Settings → Secrets and variables → Actions.'},
{lv:2,q:'Un mot de passe a été commité puis supprimé au commit suivant. Est-il en sécurité ?',o:['Oui, il n\'est plus dans le code','Non : il reste dans l\'historique Git, il faut le révoquer','Oui, si le dépôt est privé','Oui, après un git pull'],a:[1],e:'Gitleaks scanne tout l\'historique pour cette raison.'},
{lv:2,q:'Associez : quel outil fait du SCA ?',o:['Bandit','pip-audit','Flake8','OWASP ZAP'],a:[1],e:'pip-audit cherche les CVE des dépendances ; Bandit = SAST, Flake8 = linting, ZAP = DAST.'},
{lv:2,q:'Quelle faille ne peut être trouvée que par un DAST ?',o:['Un mot de passe en dur dans le code','Une dépendance vulnérable','Un en-tête de sécurité manquant sur l\'application qui tourne','Une ligne trop longue'],a:[2],e:'Les en-têtes, XSS, CSRF… n\'existent qu\'à l\'exécution.'},
{lv:3,q:'Quelle différence entre un scan d\'image pré-build et post-build ?',o:['Aucune','Pré-build : l\'image de base seule ; post-build : l\'image finale avec notre code et nos dépendances','Pré-build : le code Python ; post-build : le YAML','Le post-build est inutile'],a:[1],e:'Le post-build voit aussi les dépendances installées et les secrets copiés par erreur.'},
{lv:3,q:'Quelles mesures durcissent un conteneur ? (plusieurs réponses)',o:['Utilisateur non-root','--cap-drop=ALL','Image avec compilateurs et shell en production','Système de fichiers read-only'],a:[0,1,3],e:'L\'image finale doit être minimale : pas d\'outils ni de shell.'},
{lv:3,q:'Pourquoi préférer <code>trivy-action@0.28.0</code> à <code>trivy-action@master</code> ?',o:['C\'est plus rapide','Une version épinglée ne change pas ; master peut être modifié, voire piégé','master n\'existe pas','Pour avoir les dernières fonctionnalités'],a:[1],e:'Geler les versions protège de la supply chain.'},
{lv:3,q:'<code>pip install reqeusts</code> : quel risque ?',o:['Aucun, pip corrige','Typosquatting : un paquet piégé au nom proche de requests','Une erreur de syntaxe','Un conflit de versions'],a:[1],e:'Les faux paquets imitent les noms populaires.'}
],
exos:[
{t:'Découvrir JavaScript',pts:'exercice 1 · cours',q:`<p>Créez une fonction qui affiche le nom de votre Pokémon préféré dans la console (F12). Si aucun Pokémon n'est choisi (<code>null</code>), affichez « Choisis un Pokémon ».</p>`,r:`
<pre><code>let pokemonPrefere = "Pikachu";

function afficherPrefere(nom) {
  if (nom === null) {
    console.log("Choisis un Pokémon");
  } else {
    console.log(\`Mon Pokémon préféré est \${nom} !\`);
  }
}

afficherPrefere(pokemonPrefere);   // Mon Pokémon préféré est Pikachu !
afficherPrefere(null);             // Choisis un Pokémon</code></pre>
<p>Points clés : <code>let</code>/<code>const</code>, comparaison stricte <code>===</code>, gabarit entre backticks, appel de la fonction avec un argument.</p>`},
{t:'Tableau d\'objets : mon équipe',pts:'exercice 2 · cours',q:`<p>Stockez cinq Pokémon (nom, niveau, type) dans un tableau d'objets. Affichez-les tous, puis la liste des noms des Pokémon de niveau 10 ou plus.</p>`,r:`
<pre><code>const equipe = [
  { nom: "Pikachu",    niveau: 12, type: "électrik" },
  { nom: "Bulbizarre", niveau: 8,  type: "plante" },
  { nom: "Salamèche",  niveau: 15, type: "feu" },
  { nom: "Carapuce",   niveau: 5,  type: "eau" },
  { nom: "Évoli",      niveau: 10, type: "normal" },
];

equipe.forEach((p) =&gt; console.log(\`\${p.nom} (niv. \${p.niveau}, \${p.type})\`));

const forts = equipe
  .filter((p) =&gt; p.niveau &gt;= 10)
  .map((p) =&gt; p.nom);
console.log(forts);   // ["Pikachu", "Salamèche", "Évoli"]</code></pre>
<p><code>filter</code> garde les éléments, <code>map</code> les transforme : on peut les <b>enchaîner</b>.</p>`},
{t:'Manipuler la page (DOM)',pts:'exercice 3 · cours',q:`<p>Ajoutez un bouton « Afficher mon Pokémon préféré » qui écrit son nom dans un paragraphe, et une image qui n'apparaît qu'au survol du bouton.</p>`,r:`
<pre><code>&lt;button id="btn"&gt;Afficher mon Pokémon préféré&lt;/button&gt;
&lt;p id="info"&gt;&lt;/p&gt;
&lt;img id="img" src="pikachu.png" alt="Pikachu" hidden&gt;</code></pre>
<pre><code>const btn = document.querySelector("#btn");
const info = document.querySelector("#info");
const img = document.querySelector("#img");

btn.addEventListener("click", () =&gt; {
  info.textContent = "Pikachu, niveau 12 !";
});
btn.addEventListener("mouseover", () =&gt; { img.hidden = false; });
btn.addEventListener("mouseout",  () =&gt; { img.hidden = true; });</code></pre>
<p>Le script est inclus avec <code>defer</code> pour que les éléments existent au moment du <code>querySelector</code>.</p>`},
{t:'PokéAPI : afficher un sprite au clic',pts:'exercice 4 · cours',q:`<p>Au clic sur un bouton, récupérez votre Pokémon sur <code>https://pokeapi.co/api/v2/pokemon/&lt;nom&gt;</code> et affichez son sprite et son premier type. Gérez le cas d'un nom inconnu.</p>`,r:`
<pre><code>async function charger(nom) {
  const zone = document.querySelector("#resultat");
  try {
    const rep = await fetch(\`https://pokeapi.co/api/v2/pokemon/\${nom}\`);
    if (!rep.ok) throw new Error("Pokémon inconnu");
    const p = await rep.json();
    const img = document.createElement("img");
    img.src = p.sprites.front_default;
    img.alt = p.name;
    zone.replaceChildren(img);
    zone.append(" " + p.types[0].type.name);
  } catch (e) {
    zone.textContent = e.message;
  }
}
document.querySelector("#go").addEventListener("click", () =&gt; charger("mewtwo"));</code></pre>
<p>Points clés : <code>async</code>/<code>await</code>, test de <code>rep.ok</code> (fetch ne lève pas d'erreur sur 404), <code>try/catch</code>, création d'élément plutôt qu'<code>innerHTML</code>.</p>`},
{t:'Routes Flask CatFacts et PokéAPI',pts:'exercice API 3',q:`<p>Depuis votre back-end Flask, exposez deux routes : <code>/api/catfact</code> qui renvoie un fait sur les chats, et <code>/api/pokemon/&lt;nom&gt;</code> qui renvoie le nom, le sprite et les statistiques. Écrivez aussi l'appel côté JavaScript pour CatFacts.</p>`,r:`
<pre><code>from flask import Flask, jsonify
import requests

app = Flask(__name__)

@app.get("/api/catfact")
def catfact():
    try:
        r = requests.get("https://catfact.ninja/fact", timeout=5)
        r.raise_for_status()
    except requests.RequestException:
        return jsonify({"erreur": "service indisponible"}), 502
    return jsonify({"fact": r.json()["fact"]})

@app.get("/api/pokemon/&lt;nom&gt;")
def pokemon(nom):
    r = requests.get(f"https://pokeapi.co/api/v2/pokemon/{nom.lower()}", timeout=5)
    if r.status_code == 404:
        return jsonify({"erreur": "Pokémon inconnu"}), 404
    p = r.json()
    return jsonify({"nom": p["name"], "sprite": p["sprites"]["front_default"],
                    "stats": {s["stat"]["name"]: s["base_stat"] for s in p["stats"]}})</code></pre>
<pre><code>document.querySelector("#cat").addEventListener("click", async () =&gt; {
  const data = await (await fetch("/api/catfact")).json();
  document.querySelector("#fact").textContent = data.fact ?? data.erreur;
});</code></pre>
<p>Le front ne parle qu'à <b>notre</b> back-end ; le back-end gère les erreurs de l'API externe (502 si elle est indisponible, 404 si le Pokémon n'existe pas).</p>`},
{t:'API Banque : endpoints et validation',pts:'exercice API 7',q:`<p>Concevez l'API bancaire : listez les endpoints (méthode, URL, rôle) et écrivez la fonction de retrait qui respecte les règles (montant &gt; 0, solde jamais négatif, historique).</p>`,r:`
<div class="tbl"><table><tr><th>Méthode</th><th>URL</th><th>Rôle</th><th>Succès</th></tr>
<tr><td>POST</td><td>/accounts</td><td>créer un compte</td><td>201</td></tr>
<tr><td>GET</td><td>/accounts/&lt;id&gt;</td><td>afficher un compte</td><td>200</td></tr>
<tr><td>DELETE</td><td>/accounts/&lt;id&gt;</td><td>supprimer un compte</td><td>204</td></tr>
<tr><td>POST</td><td>/accounts/&lt;id&gt;/deposit</td><td>déposer</td><td>200</td></tr>
<tr><td>POST</td><td>/accounts/&lt;id&gt;/withdraw</td><td>retirer</td><td>200</td></tr>
<tr><td>POST</td><td>/transfers</td><td>virement entre comptes</td><td>201</td></tr>
<tr><td>GET</td><td>/accounts/&lt;id&gt;/history</td><td>historique</td><td>200</td></tr></table></div>
<pre><code>def retirer(compte, montant):
    if not isinstance(montant, (int, float)) or montant &lt;= 0:
        raise ValueError("Le montant doit être strictement positif")   # → 400
    if compte["solde"] - montant &lt; 0:
        raise ValueError("Solde insuffisant")                          # → 400
    compte["solde"] -= montant
    compte["historique"].append({"type": "retrait", "montant": montant})
    sauvegarder()        # réécrit le fichier JSON
    return compte</code></pre>
<p>Un transfert = retrait sur le compte A <b>puis</b> dépôt sur B : on vérifie tout <b>avant</b> de modifier quoi que ce soit, sinon l'argent peut disparaître à mi-chemin. Tests pytest : montant négatif, solde insuffisant, compte inconnu (404).</p>`},
{t:'Mes deux premières lignes',pts:'débutant',q:`<p>Dans la console (<kbd>F12</kbd>), crée une variable <code>prenom</code> qui contient ton prénom, puis affiche <code>Bonjour</code> suivi de ton prénom.</p>`,r:`
<pre><code>let prenom = "Lina";
console.log("Bonjour " + prenom);    // Bonjour Lina</code></pre>
<p>Le prénom est un texte : il faut des guillemets. Le <code>+</code> colle les deux textes ; l'espace est dans <code>"Bonjour "</code>.</p>`},
{t:'L\'âge l\'année prochaine',pts:'débutant',q:`<p>Crée une variable <code>age</code> avec ton âge. Ajoute 1 à cette variable, puis affiche la phrase <code>L'an prochain j'aurai 20 ans</code> (avec ton âge).</p>`,r:`
<pre><code>let age = 19;
age = age + 1;
console.log("L'an prochain j'aurai " + age + " ans");</code></pre>
<p>On modifie la variable sans réécrire <code>let</code> (elle existe déjà). On colle texte, nombre et texte avec <code>+</code>.</p>`},
{t:'Les bonnes méthodes et les bons codes',pts:'méthode',q:`<p>Pour l'application des Pokémon favoris, donnez la méthode HTTP ou le code de statut :</p><ol><li>Afficher la liste des favoris.</li><li>Ajouter un nouveau favori.</li><li>Modifier seulement le surnom d'un favori : PUT ou PATCH ?</li><li>Supprimer un favori.</li><li>Demander un Pokémon qui n'existe pas : quel code de statut ?</li></ol>`,r:`
<ol><li><code>GET /api/pokemon</code></li><li><code>POST /api/pokemon</code> (réponse <b>201 Created</b>)</li><li><code>PATCH /api/pokemon/25</code> : on ne change qu'un champ (PUT remplacerait tout l'objet)</li><li><code>DELETE /api/pokemon/25</code></li><li><b>404 Not Found</b></li></ol>`},
{t:'Ta première route Flask',pts:'code',q:`<p>Créez <code>app.py</code> avec une route <code>/api/pokemon</code> qui renvoie en JSON votre prénom et votre Pokémon préféré. Bonus : une route qui renvoie une liste de deux Pokémon.</p>`,r:`
<pre><code>from flask import Flask, jsonify

app = Flask(__name__)

@app.route("/api/pokemon")
def mon_pokemon():
    return jsonify(prenom="Lina", pokemon="Pikachu")

@app.route("/api/pokemons")
def deux_pokemons():
    return jsonify([{"nom": "Pikachu"}, {"nom": "Évoli"}])

app.run(debug=True)   # puis ouvrir http://127.0.0.1:5000/api/pokemon</code></pre>
<p>Installer Flask avant : <code>pip install flask</code> (dans le venv).</p>`},
{t:'Créer la base « gameshelf »',pts:'SQL',q:`<p>Écrivez les <code>CREATE TABLE</code> : une table <code>utilisateurs</code> (id, pseudo) et une table <code>jeux</code> (id, titre, annee, genre, plateforme, note sur 100, statut, url de jaquette, et l'identifiant de son propriétaire relié à <code>utilisateurs</code>).</p>`,r:`
<pre><code>CREATE TABLE utilisateurs (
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
    jaquette TEXT,
    utilisateur_id INTEGER,
    FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id)
);</code></pre>
<p><b>Version Python</b> (modèle du cours, la base est créée par le code, pas à la main) : <code>config.py</code> donne le chemin <code>instance/gameshelf.sqlite</code>, et <code>app.py</code> exécute les deux <code>CREATE TABLE IF NOT EXISTS</code> au lancement.</p>
<pre><code>import os, sqlite3
from flask import Flask
from config import Config

monSite = Flask(__name__)
monSite.config.from_object(Config)
os.makedirs(os.path.dirname(monSite.config["DATABASE"]), exist_ok=True)

def get_db():
    return sqlite3.connect(monSite.config["DATABASE"])

def creer_tables():
    db = get_db()
    cursor = db.cursor()
    cursor.execute("""CREATE TABLE IF NOT EXISTS utilisateurs (
        id INTEGER PRIMARY KEY, pseudo VARCHAR(50))""")
    cursor.execute("""CREATE TABLE IF NOT EXISTS jeux (
        id INTEGER PRIMARY KEY, titre VARCHAR(100), annee INT, genre VARCHAR(50),
        utilisateur_id INTEGER,
        FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id))""")
    db.commit()
    db.close()

creer_tables()
monSite.run(debug=True)</code></pre>
<p><code>IF NOT EXISTS</code> permet de relancer le programme sans erreur quand les tables existent déjà.</p>`},
{t:'Lire, rechercher et trier',pts:'SQL',q:`<p>Sur la table <code>jeux</code>, écrivez les requêtes pour :</p><ol><li>tous les jeux ;</li><li>uniquement les titres et les années ;</li><li>les jeux sortis après 2020 ;</li><li>les RPG sortis après 2015 ;</li><li>les jeux notés au moins 80 et « Terminé » ;</li><li>les jeux sortis entre 2010 et 2020 ;</li><li>les trois jeux les mieux notés.</li></ol>`,r:`
<pre><code>SELECT * FROM jeux;
SELECT titre, annee FROM jeux;
SELECT * FROM jeux WHERE annee &gt; 2020;
SELECT * FROM jeux WHERE genre = 'RPG' AND annee &gt; 2015;
SELECT * FROM jeux WHERE note &gt;= 80 AND statut = 'Terminé';
SELECT * FROM jeux WHERE annee BETWEEN 2010 AND 2020;
SELECT * FROM jeux ORDER BY note DESC LIMIT 3;</code></pre>`},
{t:'Modifier, supprimer et relier',pts:'SQL',q:`<p>1. Passez la note du jeu d'id 4 à 95. 2. Supprimez le jeu d'id 7. 3. Affichez le titre, l'année et le pseudo du propriétaire de chaque jeu. 4. Pourquoi faut-il relire sa condition avant les deux premières requêtes ?</p>`,r:`
<pre><code>UPDATE jeux SET note = 95 WHERE id = 4;
DELETE FROM jeux WHERE id = 7;

SELECT jeux.titre, jeux.annee, utilisateurs.pseudo
FROM jeux
JOIN utilisateurs ON jeux.utilisateur_id = utilisateurs.id;</code></pre>
<p>4. Sans <code>WHERE</code> (ou avec une mauvaise condition), <code>UPDATE</code> modifie et <code>DELETE</code> supprime <b>toutes</b> les lignes : il n'y a pas d'annulation.</p>`},
{t:'Docker 1 · Utiliser Docker',pts:'exercice 1 · cours',q:`<p>Téléchargez (pull) une image de votre choix sur Docker Hub (ubuntu, alpine, python…). Lancez le conteneur avec l'option <code>-it</code> pour « entrer » dedans, promenez-vous dans les dossiers, créez un fichier <code>hello.txt</code> et écrivez dedans. Que devient ce fichier si vous lancez un nouveau conteneur ?</p>`,r:`
<pre><code>docker pull ubuntu
docker run -it --name test ubuntu bash     # alpine : sh au lieu de bash

# dans le conteneur :
pwd
ls /
cd /tmp
echo "Hello depuis le conteneur" &gt; hello.txt
cat hello.txt
exit</code></pre>
<p>Un nouveau <code>docker run -it ubuntu bash</code> crée un <b>nouveau</b> conteneur : <code>hello.txt</code> n'y est pas. Le fichier existe encore dans l'ancien conteneur (<code>docker start -ai test</code>) tant qu'il n'est pas supprimé (<code>docker rm test</code>). C'est la preuve qu'un conteneur est <b>éphémère</b> : pour garder des données, il faut un volume (exercice 6).</p>`},
{t:'Docker 2 · Conteneuriser son application web',pts:'exercice 2 · cours',q:`<p>Créez un <code>Dockerfile</code> pour votre application Flask, construisez l'image, lancez l'application conteneurisée et ouvrez-la dans votre navigateur.</p>`,r:`
<p><b>1. Dans <code>app.py</code></b>, Flask doit écouter sur toutes les interfaces du conteneur :</p>
<pre><code>if __name__ == "__main__":
    monSite.run(host="0.0.0.0", port=5000)</code></pre>
<p><b>2. <code>Dockerfile</code></b> à la racine du projet :</p>
<pre><code>FROM python:3.13-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

RUN useradd --create-home appuser &amp;&amp; chown -R appuser /app
USER appuser

EXPOSE 5000
CMD ["python", "app.py"]</code></pre>
<p><b>3. Construire et lancer :</b></p>
<pre><code>docker build -t gameshelf .
docker run -p 5000:5000 gameshelf</code></pre>
<p>Puis ouvrir http://127.0.0.1:5000. Arrêter avec <kbd>Ctrl</kbd>+<kbd>C</kbd> ou <code>docker stop</code>.</p>
<div class="tip">Les dépendances sont installées en root, puis on passe sur l'utilisateur <code>appuser</code> pour lancer l'application. <code>chown</code> lui permet d'écrire la base SQLite dans <code>/app/instance</code>.</div>`},
{t:'Docker 3 · Partager son Dockerfile',pts:'exercice 3 · cours',q:`<p>Poussez votre Dockerfile sur GitHub, partagez le lien avec votre voisin, récupérez (pull) le sien, puis lancez son conteneur et accédez à son application web.</p>`,r:`
<pre><code># chez vous
git add Dockerfile requirements.txt
git commit -m "build(docker): Dockerfile de l'application"
git push

# le projet du voisin
git clone https://github.com/&lt;voisin&gt;/&lt;projet&gt;.git
cd &lt;projet&gt;
docker build -t app-voisin .
docker run -p 5000:5000 app-voisin</code></pre>
<p>Si le port 5000 est déjà pris par votre propre conteneur, publiez l'application du voisin sur un autre port de l'hôte : <code>-p 5001:5000</code>, puis http://127.0.0.1:5001.</p>
<div class="trap">Le <code>requirements.txt</code> doit être poussé avec le Dockerfile : sans lui, <code>pip install</code> échoue au build chez le voisin.</div>`},
{t:'Docker 4 · Reproductibilité',pts:'exercice 4 · cours',q:`<p>Lancez l'application web d'un camarade depuis son GitHub. Règle : <b>aucun <code>pip install</code></b> sur la machine hôte (désactivez vos venv). L'application doit s'exécuter sans installer la moindre librairie sur votre PC.</p>`,r:`
<pre><code>deactivate                      # sortir de tout venv
git clone https://github.com/&lt;camarade&gt;/&lt;projet&gt;.git
cd &lt;projet&gt;
docker build -t app-camarade .
docker run --rm -p 5000:5000 app-camarade</code></pre>
<p>Tout ce dont l'application a besoin (Python, Flask, requests…) est installé <b>dans l'image</b> pendant le build. Votre PC n'a besoin que de Docker : c'est la reproductibilité. <code>--rm</code> supprime le conteneur à l'arrêt.</p>
<p>Si ça échoue chez vous mais marche chez lui, cherchez ce qui n'est pas dans le dépôt : un <code>requirements.txt</code> incomplet, un fichier ignoré par Git, un chemin absolu propre à son PC, une variable d'environnement attendue.</p>`},
{t:'Docker 5 · .dockerignore, port et nom de l\'image',pts:'exercice 5 · cours',q:`<p>Ajoutez un <code>.dockerignore</code>, changez le port, changez le nom de l'image, puis relancez votre application web.</p>`,r:`
<p><b>1. <code>.dockerignore</code></b> : ce qui ne doit pas entrer dans l'image.</p>
<pre><code>.venv
__pycache__
.git
.env
instance
*.sqlite</code></pre>
<p>Image plus légère, build plus rapide, et surtout <b>pas de secret</b> (<code>.env</code>) ni de base de données embarqués dans l'image.</p>
<p><b>2. Changer le port :</b> le plus simple est de changer le port de l'hôte, sans toucher au code : <code>-p 8080:5000</code>. Pour changer aussi le port de l'application, modifiez <code>port=</code> dans <code>app.py</code> et <code>EXPOSE</code> dans le Dockerfile, puis publiez le même port : <code>-p 8080:8080</code>.</p>
<p><b>3. Nouveau nom et relance :</b></p>
<pre><code>docker build -t ma-bibliotheque .
docker run -p 8080:5000 ma-bibliotheque</code></pre>
<p>Puis http://127.0.0.1:8080.</p>`},
{t:'Docker 6 · Persistance des données (volumes)',pts:'exercice 6 · cours',q:`<p>Comprenez les volumes et sauvegardez <code>data.json</code> en dehors du conteneur. Livrable : la commande <code>docker run</code> avec volume.</p>`,r:`
<p>L'application écrit dans <code>/app/data/data.json</code> (dossier <code>data</code> du projet, <code>WORKDIR /app</code>). On monte ce dossier sur un volume :</p>
<pre><code># Volume nommé, géré par Docker
docker run -d --name app -p 5000:5000 -v app-data:/app/data mon-image

# Ou dossier du PC (PowerShell), pour voir data.json dans l'explorateur
docker run -d --name app -p 5000:5000 -v "\${PWD}/data:/app/data" mon-image</code></pre>
<p><b>Vérifier la persistance :</b> ajoutez une donnée, puis</p>
<pre><code>docker rm -f app
docker run -d --name app -p 5000:5000 -v app-data:/app/data mon-image</code></pre>
<p>La donnée est toujours là : elle est dans le volume, pas dans le conteneur. <code>docker volume ls</code> liste les volumes.</p>
<div class="trap">Si l'application tourne avec un utilisateur non-root, il doit avoir le droit d'écrire dans <code>/app/data</code> : créez le dossier et faites le <code>chown</code> dans le Dockerfile, avant <code>USER</code>.</div>`},
{t:'CI 1 · Premier workflow et Gitleaks',pts:'exercice 1 · cours',q:`<p>Dans un dépôt de test, créez <code>.github/workflows/ci.yml</code> avec un job de secrets scanning (Gitleaks). Laissez volontairement un faux token au format <code>ghp_</code> dans un fichier, poussez, et regardez le résultat dans l'onglet <b>Actions</b>.</p>`,r:`
<pre><code>name: CI
on: [push]
jobs:
  secrets:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - name: Gitleaks
        uses: gitleaks/gitleaks-action@v2
        env:
          GITHUB_TOKEN: &#36;{{ secrets.GITHUB_TOKEN }}</code></pre>
<p>Le job échoue (croix rouge) : Gitleaks a trouvé le token. <code>fetch-depth: 0</code> récupère tout l'historique, sinon un secret d'un ancien commit passerait inaperçu.</p>
<div class="trap">Retirer le token au commit suivant ne suffit pas : il reste dans l'historique. Un vrai token devrait être <b>révoqué</b>. N'utilisez qu'un faux token, dans un dépôt de test.</div>`},
{t:'CI 2 · Un job SAST qui dépend du secrets scanning',pts:'exercice 2 · cours',q:`<p>Ajoutez un job Bandit qui ne démarre que si le job Gitleaks a réussi. Vérifiez l'enchaînement dans l'onglet Actions. Si la pipeline échoue, corrigez (shift left) et repoussez.</p>`,r:`
<pre><code>  sast:
    needs: secrets
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - run: pip install bandit
      - run: bandit -r . --severity-level medium</code></pre>
<p>Dans l'onglet Actions, le graphe montre <code>secrets → sast</code>. Si <code>secrets</code> échoue, <code>sast</code> est marqué <i>skipped</i> : c'est le fail fast.</p>`},
{t:'CI 3 · Déclencheurs et étapes',pts:'exercice 2 bis · cours',q:`<p>Un workflow déclenché sur <code>push</code> qui affiche « Hello CI » puis la version de Python. Bonus : faites échouer une étape volontairement et observez.</p>`,r:`
<pre><code>name: Hello
on: [push]
jobs:
  hello:
    runs-on: ubuntu-latest
    steps:
      - run: echo "Hello CI"
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - run: python --version
      - run: exit 1        # bonus : l'étape échoue</code></pre>
<p>Avec <code>exit 1</code>, l'étape est rouge et les étapes suivantes ne s'exécutent pas : un code de retour différent de 0 = échec.</p>`},
{t:'CI 4 · Le linting fait échouer la CI',pts:'exercice 3 · cours',q:`<p>Ajoutez flake8 au workflow pour faire échouer la pipeline en cas d'erreur. Poussez un code avec une erreur (import inutile), constatez la CI rouge, corrigez, et vérifiez qu'elle repasse au vert.</p>`,r:`
<pre><code>      - run: pip install flake8
      - run: flake8 . --max-line-length=120</code></pre>
<p>Exemple d'erreur : <code>import os</code> jamais utilisé → <code>F401 'os' imported but unused</code>. flake8 renvoie un code d'erreur, l'étape échoue. On supprime l'import, nouveau commit (<code>style: supprime un import inutile</code>), la CI repasse au vert.</p>`},
{t:'CI 5 · Une CI « intelligente »',pts:'exercice 4 · cours',q:`<p>Modifiez le workflow pour : ne lancer les tests que si des fichiers Python ont changé, séparer les jobs <code>test</code> et <code>build</code>, et ne builder l'image Docker que si les tests sont OK.</p>`,r:`
<pre><code>name: CI
on:
  push:
    paths:
      - "**.py"
      - "requirements*.txt"
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - run: pip install -r requirements-dev.txt
      - run: pytest

  build:
    needs: test
    if: success()
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: docker build -t monapp .</code></pre>
<p><code>paths</code> filtre le déclenchement ; <code>needs</code> + <code>if: success()</code> rendent le build conditionnel.</p>`},
{t:'CI 6 · DevSecOps : du code qui marche mais qui est vulnérable',pts:'exercice 5 · cours',q:`<p>Ajoutez un SAST (Bandit ou Semgrep) et un SCA (pip-audit, Trivy ou Dependabot) à votre pipeline. Introduisez une faiblesse, observez l'échec de la CI, puis corrigez le code.</p>`,r:`
<pre><code>  sca:
    needs: secrets
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - run: pip install pip-audit
      - run: pip-audit -r requirements.txt</code></pre>
<p>Faiblesses faciles à tester : <code>app.run(debug=True)</code> (Bandit B201), une requête SQL construite avec une f-string (B608), ou une vieille version épinglée d'une bibliothèque connue pour une CVE (pip-audit). Le code « marche », mais la CI échoue : c'est tout l'intérêt.</p>
<p>Correction : <code>debug=False</code>, requête paramétrée avec <code>?</code>, mise à jour de la dépendance. La CI repasse au vert.</p>`}
]
});
