"""Guardia_Rev · contenu des pages légales (mentions légales, confidentialité, CGU), utilisé par tools/build_pages.py."""
CONTACT = "tgagnepain@guardiaschool.fr"
MAJ = "30 novembre 2026"

MENTIONS = f"""
<p class="eyebrow">Informations légales</p>
<h1>Mentions légales</h1>
<p class="lede">Informations prévues par la loi pour la confiance dans l'économie numérique (LCEN, article 6). Dernière mise à jour : {MAJ}.</p>

<section><h2>Site non officiel</h2>
<p>Guardia_Rev est un site de révision créé par un étudiant pour sa promotion. C'est un <b>site non officiel</b> : il n'est ni édité, ni validé, ni financé, ni rattaché d'aucune façon à Guardia Cybersecurity School, à Quest Education Group ou à leurs intervenants. Le nom « Guardia » est cité uniquement pour indiquer la formation concernée ; il appartient à son titulaire.</p></section>

<section><h2>Éditeur</h2>
<ul><li>Site personnel, gratuit et non commercial, édité à titre de particulier par un étudiant de GCS1, sous le pseudonyme <b>Titan_gp1</b>.</li>
<li>Directeur de la publication : l'éditeur (Titan_gp1).</li>
<li>Contact : <a href="mailto:{CONTACT}">{CONTACT}</a></li></ul>
<p class="small muted">Comme le permet l'article 6-III-2 de la LCEN pour un éditeur non professionnel, l'identité complète de l'éditeur est tenue à la disposition de l'hébergeur.</p></section>

<section><h2>Hébergement</h2>
<div class="tbl"><table>
<tr><th scope="row">Pages du site</th><td><b>GitHub, Inc.</b> (GitHub Pages)<br>88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis<br><a href="https://github.com" rel="noopener">github.com</a> · téléphone : +1 877 448 4820</td></tr>
<tr><th scope="row">Comptes et données</th><td><b>Google Ireland Limited</b> (Firebase)<br>Gordon House, Barrow Street, Dublin 4, Irlande<br><a href="https://firebase.google.com" rel="noopener">firebase.google.com</a> · téléphone : +353 1 436 1000</td></tr>
</table></div></section>

<section><h2>Propriété intellectuelle</h2>
<ul><li>Le <b>code</b> du site est publié sous licence <b>MIT</b>.</li>
<li>Les <b>contenus de révision</b> rédigés pour le site (cours, cartes, QCM, exercices, corrigés) sont publiés sous licence <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr" rel="noopener license">Creative Commons BY-NC-SA 4.0</a> : réutilisation libre en citant la source, sans usage commercial, et dans les mêmes conditions.</li>
<li>Les supports de cours, cahiers des charges et sujets d'examen de l'école ou des intervenants restent la propriété de leurs auteurs. Le site les cite comme sources (page Fiabilité) et en reformule les notions ; il ne les redistribue pas.</li>
<li>Polices Rethink Sans et JetBrains Mono (SIL Open Font License), hébergées sur le site ; icônes Lucide (licence ISC).</li></ul></section>

<section><h2>Responsabilité</h2>
<p>Les contenus sont rédigés avec soin mais sans garantie d'exactitude ni d'exhaustivité : en cas de doute, le support et la parole de l'intervenant font foi. Une erreur, un contenu à retirer ou un droit à faire valoir ? Écrivez à <a href="mailto:{CONTACT}">{CONTACT}</a> : la demande est traitée dans les meilleurs délais.</p></section>
"""

CONFIDENTIALITE = f"""
<p class="eyebrow">Données personnelles</p>
<h1>Politique de confidentialité</h1>
<p class="lede">Ce que Guardia_Rev fait de vos données, en clair. Cette page décrit ce que le code du site fait réellement. Dernière mise à jour : {MAJ}.</p>

<section><h2>En bref</h2>
<ul><li>Pas de publicité, pas de mesure d'audience, pas de traceur tiers, pas de revente de données.</li>
<li>Seules les données utiles au fonctionnement sont collectées : votre compte, votre progression, votre profil dans le classement et vos défis.</li>
<li>Vous pouvez tout effacer vous-même depuis <b>Mon profil</b>, ou en écrivant à <a href="mailto:{CONTACT}">{CONTACT}</a>.</li></ul></section>

<section><h2>Responsable du traitement</h2>
<p>L'éditeur du site, Titan_gp1 (particulier, étudiant de GCS1). Contact : <a href="mailto:{CONTACT}">{CONTACT}</a>.</p></section>

<section><h2>Les données traitées</h2>
<div class="tbl"><table>
<tr><th>Traitement</th><th>Données</th><th>Pourquoi</th><th>Base légale</th><th>Qui y accède</th></tr>
<tr><td>Compte</td><td>Adresse @guardiaschool.fr, mot de passe (conservé sous forme hachée par Firebase, jamais visible), identifiant technique, dates de création et de connexion, méthode de connexion (email ou compte Google de l'école)</td><td>Réserver l'accès aux étudiants de l'école et vous connecter</td><td>Exécution des conditions d'utilisation</td><td>Vous ; Firebase (Google) comme sous-traitant</td></tr>
<tr><td>Progression</td><td>Pseudo, sections lues, résultats de QCM, cartes, exercices, tâches réussies dans le Labo, XP, série de jours, date de partiels saisie, réglages du planning (temps par jour, jours de repos, priorités), journal d'utilisation de l'IA si vous le remplissez</td><td>Reprendre vos révisions sur tous vos appareils</td><td>Exécution des conditions d'utilisation</td><td>Vous seul</td></tr>
<tr><td>Profil de la promo</td><td>Pseudo, XP, niveau, série, badges ; photo, bio et groupe <b>seulement si vous les ajoutez</b> (photo réduite à 192 px)</td><td>Classement et défis entre étudiants</td><td>Exécution des conditions d'utilisation ; consentement pour la photo, la bio et le groupe, facultatifs</td><td>Les étudiants connectés au site</td></tr>
<tr><td>Défis</td><td>Identifiants et pseudos des deux joueurs, matière, questions, scores, temps, dates</td><td>Jouer un défi à deux</td><td>Exécution des conditions d'utilisation</td><td>Les deux joueurs seulement</td></tr>
<tr><td>Emails du service</td><td>Adresse email</td><td>Envoyer la confirmation d'adresse, la réinitialisation du mot de passe ou le lien de connexion</td><td>Exécution des conditions d'utilisation</td><td>Firebase (Google), qui envoie ces emails</td></tr>
<tr><td>Journaux techniques</td><td>Adresse IP, date, page demandée, navigateur</td><td>Sécurité et bon fonctionnement de l'hébergement</td><td>Intérêt légitime (sécurité)</td><td>GitHub et Google, selon leurs propres règles</td></tr>
</table></div>
<p class="small muted">L'option « Apparaître dans le classement » de Mon profil retire votre profil du classement et de la liste des adversaires. Le profil reste rattaché à votre compte tant que celui-ci existe.</p></section>

<section><h2>Durée de conservation</h2>
<p>Vos données sont conservées tant que votre compte existe. Vous pouvez à tout moment, depuis <b>Mon profil</b> : effacer votre progression, ou supprimer votre compte (compte, progression et profil). Vous pouvez aussi demander la suppression par email.</p></section>

<section><h2>Sous-traitants et transferts hors de l'Union européenne</h2>
<ul><li><b>Google Ireland Limited / Google LLC (Firebase)</b> : authentification, base de données, envoi des emails du service. Les données sont stockées sur les serveurs de Google, qui peuvent se trouver hors de l'Union européenne (voir les transferts ci-dessous).</li>
<li><b>GitHub, Inc. (GitHub Pages)</b> : hébergement des pages du site, aux États-Unis.</li></ul>
<p><b>Labo DevSecOps.</b> Quand vous cliquez sur « Envoyer », « Vérifier maintenant » ou dans un exercice d'API du Labo, votre navigateur interroge directement l'API publique choisie (<b>PokéAPI</b>, pokeapi.co ; <b>CatFacts</b>, catfact.ninja ; <b>JSONPlaceholder</b>, jsonplaceholder.typicode.com) ; l'image d'un Pokémon est chargée depuis raw.githubusercontent.com. Ces services reçoivent alors votre adresse IP, comme pour toute page web, et ce que vous avez saisi dans la requête, mais aucune donnée de votre compte. Rien n'est envoyé tant que vous ne cliquez pas. Un jeton saisi dans le client d'API n'est jamais enregistré. Les requêtes SQL s'exécutent entièrement dans votre navigateur.</p>
<p>Ces prestataires peuvent traiter des données aux États-Unis. Ces transferts sont encadrés par le cadre de protection des données UE–États-Unis (décision d'adéquation de la Commission européenne du 10 juillet 2023) et par les clauses contractuelles types de la Commission européenne prévues dans leurs conditions.</p></section>

<section><h2>Cookies et stockage dans votre navigateur</h2>
<p>Le site ne dépose <b>aucun cookie publicitaire ni de mesure d'audience</b>, et ne charge aucun script de suivi. Il utilise uniquement le stockage de votre navigateur pour ce qui est strictement nécessaire : rester connecté (Firebase), mémoriser le thème clair ou sombre, terminer une connexion par lien email, garder vos brouillons d'exercices, le code tapé dans les exercices interactifs, l'historique du client d'API (sans jeton) et le dernier JSON analysé dans le Labo (ils ne quittent pas votre navigateur). Ces usages sont dispensés de consentement : c'est pourquoi il n'y a pas de bandeau cookies. Les polices sont hébergées sur le site lui-même.</p></section>

<section><h2>Vos droits</h2>
<p>Vous disposez d'un droit d'accès, de rectification, d'effacement, d'opposition, de limitation et de portabilité sur vos données. Pour les exercer, écrivez à <a href="mailto:{CONTACT}">{CONTACT}</a> depuis votre adresse de l'école : une réponse vous est apportée dans un délai d'un mois.</p>
<p>Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la <b>CNIL</b> : <a href="https://www.cnil.fr/fr/plaintes" rel="noopener">cnil.fr/fr/plaintes</a>, ou 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07.</p></section>

<section><h2>Sécurité</h2>
<p>Connexion chiffrée (HTTPS) ; accès à la base limité aux comptes @guardiaschool.fr dont l'adresse est confirmée ; règles de sécurité qui empêchent chacun de lire la progression ou les défis des autres ; aucun script tiers en dehors de Firebase ; politique de sécurité du contenu (CSP) sur toutes les pages.</p></section>
"""

CGU = f"""
<p class="eyebrow">Règles du site</p>
<h1>Conditions générales d'utilisation</h1>
<p class="lede">Les règles pour utiliser Guardia_Rev. En créant un compte ou en vous connectant, vous les acceptez. Version du {MAJ}.</p>

<section><h2>1. Objet</h2>
<p>Guardia_Rev est un site gratuit de révision des partiels de la promotion GCS1 : cours, QCM, cartes, exercices, partiels blancs, agenda, classement et défis entre étudiants.</p></section>

<section><h2>2. Site non officiel</h2>
<p>Le site est édité par un étudiant, à titre personnel. Il n'est ni édité, ni validé, ni rattaché d'aucune façon à Guardia Cybersecurity School. Ses contenus ne remplacent pas les cours : en cas de doute, le support et la parole de l'intervenant font foi.</p></section>

<section><h2>3. Accès et compte</h2>
<ul><li>L'accès est réservé aux personnes disposant d'une adresse <b>@guardiaschool.fr</b>, confirmée par un lien reçu par email.</li>
<li>Un seul compte par personne. Les informations fournies doivent être exactes ; le mot de passe est personnel et ne doit pas être partagé.</li>
<li>Vous êtes responsable de ce qui est fait avec votre compte. Signalez tout usage frauduleux à <a href="mailto:{CONTACT}">{CONTACT}</a>.</li></ul></section>

<section><h2>4. Règles d'usage</h2>
<p>Il est interdit :</p>
<ul><li>de publier dans un pseudo, une bio ou une photo un contenu illicite, injurieux, discriminatoire, à caractère sexuel ou portant atteinte aux droits d'autrui ;</li>
<li>d'usurper l'identité d'une autre personne ;</li>
<li>de fausser le classement ou les défis (modification directe des données, automatisation, exploitation d'un bug) ;</li>
<li>de tenter d'accéder à des données qui ne vous appartiennent pas, de tester des failles, de surcharger ou d'attaquer le site. Une faille trouvée par hasard se signale à l'éditeur, sans l'exploiter (voir <a href="/.well-known/security.txt">security.txt</a>).</li></ul></section>

<section><h2>5. Classement et défis</h2>
<p>Votre pseudo, votre niveau, vos XP, votre série, vos badges et, si vous les ajoutez, votre photo, votre bio et votre groupe sont visibles par les étudiants connectés. L'option « Apparaître dans le classement » de Mon profil vous retire du classement et de la liste des adversaires.</p></section>

<section><h2>6. Contenus et propriété intellectuelle</h2>
<ul><li>Les contenus de révision sont fournis à titre d'aide, sans garantie d'exactitude. Une erreur se signale à l'éditeur.</li>
<li>Le code est sous licence MIT, les contenus rédigés pour le site sous licence CC BY-NC-SA 4.0 (voir les <a href="mentions-legales.html">mentions légales</a>). Les documents de l'école restent la propriété de leurs auteurs.</li>
<li>Vous restez propriétaire de votre photo et de votre bio ; vous autorisez leur affichage aux étudiants connectés tant que votre compte existe.</li></ul></section>

<section><h2>7. Disponibilité</h2>
<p>Le site est proposé gratuitement, sans garantie de disponibilité. Il peut être modifié, interrompu ou fermé à tout moment, notamment après la période des partiels.</p></section>

<section><h2>8. Suspension et suppression du compte</h2>
<ul><li>Vous pouvez supprimer votre compte à tout moment depuis <b>Mon profil</b> : votre progression et votre profil sont alors supprimés.</li>
<li>En cas de non-respect de ces conditions, l'éditeur peut retirer un contenu, réinitialiser un score, suspendre ou supprimer un compte.</li></ul></section>

<section><h2>9. Responsabilité</h2>
<p>L'éditeur ne saurait être tenu responsable d'un résultat à un examen, d'une interruption du service ou d'une perte de progression. Chacun reste responsable de l'usage qu'il fait de son compte et des contenus qu'il publie.</p></section>

<section><h2>10. Données personnelles</h2>
<p>Le traitement de vos données est décrit dans la <a href="confidentialite.html">politique de confidentialité</a>.</p></section>

<section><h2>11. Modification et droit applicable</h2>
<p>Ces conditions peuvent évoluer ; la date de version figure en haut de la page. Elles sont soumises au droit français.</p></section>
"""
