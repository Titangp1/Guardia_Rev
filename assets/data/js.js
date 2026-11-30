/* Guardia_Rev · JavaScript & API (cours « JS et API », Y. Baghdadi) : API, requests, JavaScript, DOM, fetch, Flask. */
window.GR=window.GR||{subjects:[]};
GR.subjects.push({
id:'js', name:'JavaScript & API', icon:'JS', color:'linear-gradient(140deg,#eab308,#a16207)',
exam:'UE DevSecOps · Cours « JavaScript et API » et « Backend et base de données »',
short:'API (définition, types, documentation), requests et venv, bases de JavaScript, DOM, fetch et async/await, Flask, exercices CatFacts, PokéAPI, TMDB, Banque, JWT ; back-end Flask, CRUD et codes HTTP, bases de données SQLite et MySQL, SQL (CREATE, INSERT, SELECT, WHERE, ORDER BY, UPDATE, DELETE, JOIN).',
intro:'Le cours « JavaScript et API » : ce qu\'est une API et comment la lire, la consommer depuis Python (requests) et depuis le navigateur (JavaScript, fetch), manipuler la page (DOM), puis exposer ses propres routes avec Flask et enregistrer les données dans une base SQL (projet bibliothèque de jeux vidéo). Exemples fil rouge : Pokémon et jeux vidéo.',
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
<div class="tip">Les filtres (recherche par titre, genre, année, note minimale) passent en paramètres d'URL : <code>GET /api/jeux?genre=RPG&amp;note_min=90</code>. Flask construit une requête SQL adaptée, toujours avec des <code>?</code>.</div>`}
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
['Pourquoi écrire <code>WHERE titre = ?</code> plutôt que coller la valeur dans la requête ?','Requête paramétrée : la valeur ne peut pas modifier la requête. Coller la valeur ouvre une <b>injection SQL</b>.']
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
{lv:3,q:'Pourquoi écrire <code>execute("SELECT * FROM jeux WHERE titre = ?", (titre,))</code> plutôt qu\'une f-string ?',o:['C\'est plus rapide à taper','Pour éviter une injection SQL : la valeur ne peut pas modifier la requête','Parce que les f-strings n\'existent pas en Python','Pour trier les résultats'],a:[1],e:'Requête paramétrée : avec une f-string, un titre comme \' OR \'1\'=\'1 changerait la requête (injection SQL, OWASP A03).'}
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
<p>4. Sans <code>WHERE</code> (ou avec une mauvaise condition), <code>UPDATE</code> modifie et <code>DELETE</code> supprime <b>toutes</b> les lignes : il n'y a pas d'annulation.</p>`}
]
});
