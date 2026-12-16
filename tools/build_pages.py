"""Guardia_Rev · génère les pages HTML du site (une par écran), les pages légales, robots.txt et security.txt.

Toutes les pages partagent le même en-tête de sécurité : politique de sécurité du contenu (CSP) stricte,
aucune ressource tierce hors Firebase (et, à la demande, PokéAPI, CatFacts et JSONPlaceholder pour les exercices et le Labo), polices et sql.js hébergés sur le site, protection contre l'intégration
dans une autre page. Usage, depuis la racine du dépôt :
    python tools/build_pages.py
"""
import base64
import hashlib
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import legal  # noqa: E402  (contenu des pages légales)

VERSION = "9.16.0"
ROOT = Path(__file__).resolve().parent.parent
SITE = "https://guardiarev.space"
DATA = ["isr", "supervision", "fondamentaux", "devsecops", "web", "incident", "anglais", "js", "secure", "agenda", "levels", "sources", "infos", "fichiers", "sujets", "labs"]

# Fichiers de cours : index généré depuis le dossier fichiers/ (anonymisé avant d'y être déposé).
FICHIERS = ROOT / "fichiers"
ORDRE = ["ISR", "DevSecOps", "HTML, CSS & Git", "Gestion d'incident", "Anglais", "JavaScript & API", "Vie étudiante"]


def LONG(d):
    # Sous Windows, les chemins de plus de 260 caractères ne se lisent qu'avec le préfixe \\?\ .
    return Path(r"\\?" + "\\" + str(d.resolve())) if sys.platform == "win32" else d


def arbre(d, base):
    dirs = sorted((p for p in d.iterdir() if p.is_dir()), key=lambda p: (ORDRE.index(p.name) if p.name in ORDRE else 99, p.name.lower()))
    files = sorted((p for p in d.iterdir() if p.is_file()), key=lambda p: p.name.lower())
    return ([{"n": p.name, "c": arbre(p, base)} for p in dirs]
            + [{"n": p.name, "s": p.stat().st_size, "p": "fichiers/" + p.relative_to(base).as_posix()} for p in files])


def ecrire_index_fichiers():
    import json
    base = LONG(FICHIERS)
    t = arbre(base, base) if FICHIERS.is_dir() else []
    (ROOT / "assets" / "data" / "fichiers.js").write_text(
        "/* Guardia_Rev · index des fichiers de cours, généré par tools/build_pages.py (ne pas modifier à la main). */\n"
        "window.GR=window.GR||{};GR.fichiers=" + json.dumps(t, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    print("écrit assets/data/fichiers.js")


ecrire_index_fichiers()

# fichier, identifiant de page, titre, description, charge les données de cours ?
PAGES = [
    ("index.html", "accueil", "Tableau de bord", "Votre progression, vos révisions du jour et vos défis.", True),
    ("connexion.html", "connexion", "Connexion", "Connexion réservée aux étudiants Guardia (@guardiaschool.fr).", False),
    ("matieres.html", "matieres", "Matières", "Les neuf matières des premiers partiels de GCS1.", True),
    ("cours.html", "cours", "Cours", "Fiche de cours de la matière.", True),
    ("qcm.html", "qcm", "QCM", "QCM corrigés de la matière.", True),
    ("cartes.html", "cartes", "Cartes", "Cartes de révision à répétition espacée.", True),
    ("exercices.html", "exercices", "Exercices", "Exercices type partiel avec corrigé.", True),
    ("defis.html", "defis", "Défis", "Défiez un camarade sur les mêmes questions.", True),
    ("classement.html", "classement", "Classement", "Classement des étudiants par XP.", True),
    ("joueur.html", "joueur", "Profil d'un joueur", "Profil public d'un étudiant.", True),
    ("profil.html", "profil", "Mon profil", "Votre profil, vos badges et vos réglages.", True),
    ("partiel.html", "partiel", "Partiel blanc", "Partiel blanc chronométré, toutes matières.", True),
    ("entrainements.html", "entrainements", "Entraînements", "Sous-réseaux, ports, modèle OSI et commandes.", True),
    ("planning.html", "planning", "Planning de révision", "Emploi du temps de révision jusqu'aux partiels : temps par jour, jours de repos, priorités, calendrier et export agenda.", True),
    ("agenda.html", "agenda", "Agenda", "Cours, langues, vacances et partiels de la promo.", True),
    ("labo.html", "labo", "Labo DevSecOps", "Exercices corrigés automatiquement, SQL dans le navigateur, schémas pas à pas, client d'API, explorateur JSON, monitoring et journal de l'IA.", True),
    ("fiabilite.html", "fiabilite", "Fiabilité", "D'où viennent les cours, QCM et exercices du site.", True),
    ("lexique.html", "lexique", "Lexique", "Toutes les notions à connaître, filtrables.", True),
    ("fichiers.html", "fichiers", "Fichiers de cours", "Supports, consignes et rendus de la promo, classés par matière.", True),
]

# Pages légales statiques : lisibles sans compte et sans JavaScript.
LEGAL = [
    ("mentions-legales.html", "Mentions légales", "Éditeur, hébergeurs, propriété intellectuelle et responsabilité.", legal.MENTIONS),
    ("confidentialite.html", "Politique de confidentialité", "Les données traitées par Guardia_Rev, pourquoi, combien de temps et vos droits.", legal.CONFIDENTIALITE),
    ("cgu.html", "Conditions générales d'utilisation", "Les règles d'utilisation de Guardia_Rev.", legal.CGU),
]

# Seul script en ligne du site : applique le thème avant l'affichage et refuse d'être affiché dans le cadre
# d'un autre site (anti-clickjacking : GitHub Pages ne permet pas d'envoyer l'en-tête frame-ancestors).
HEAD_JS = ("(function(){try{var t=localStorage.getItem('gr-theme');document.documentElement.dataset.theme=t||'dark'}catch(e){}"
           "if(window.top!==window.self){try{window.top.location.replace(window.self.location.href)}"
           "catch(e){document.documentElement.style.display='none'}}})();")
HEAD_HASH = "sha256-" + base64.b64encode(hashlib.sha256(HEAD_JS.encode("utf-8")).digest()).decode()

# Politique de sécurité du contenu : seules les ressources du site et de Firebase (Google) sont autorisées.
CSP = "; ".join([
    "default-src 'self'",
    f"script-src 'self' '{HEAD_HASH}' 'wasm-unsafe-eval' https://www.gstatic.com https://apis.google.com",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https://raw.githubusercontent.com",
    "font-src 'self'",
    "connect-src 'self' https://*.googleapis.com https://guardiarev.firebaseapp.com https://pokeapi.co https://catfact.ninja https://jsonplaceholder.typicode.com",
    "frame-src 'self' https://guardiarev.firebaseapp.com https://accounts.google.com https://apis.google.com",
    "worker-src 'self' blob:",
    "manifest-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "upgrade-insecure-requests",
])

HEAD = """<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="{csp}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title} · Guardia_Rev</title>
<meta name="description" content="{desc}">
<meta name="author" content="Titan_gp1">
<meta name="robots" content="noindex, nofollow, noarchive">
<meta name="theme-color" content="#070707">
<link rel="icon" href="assets/logo.svg?v={v}" type="image/svg+xml">
<link rel="icon" href="assets/icon-180.png?v={v}" type="image/png" sizes="180x180">
<link rel="apple-touch-icon" href="assets/icon-180.png?v={v}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Guardia_Rev">
<meta property="og:locale" content="fr_FR">
<meta property="og:title" content="{ogtitle}">
<meta property="og:description" content="{ogdesc}">
<meta property="og:url" content="{site}/{file}">
<meta property="og:image" content="{site}/assets/og.png?v={v}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Guardia_Rev, révisions des partiels GCS1">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{ogtitle}">
<meta name="twitter:description" content="{ogdesc}">
<meta name="twitter:image" content="{site}/assets/og.png?v={v}">
<script>{headjs}</script>
<link rel="preload" href="assets/fonts/rethink-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/fonts.css?v={v}">
<link rel="stylesheet" href="assets/style.css?v={v}">
<link rel="stylesheet" href="assets/theme.css?v={v}">
<link rel="stylesheet" href="assets/studio.css?v={v}">
<link rel="stylesheet" href="assets/vitrine.css?v={v}">"""

NONOFF = '<p class="nonoff" role="note"><b>Site non officiel</b> · non rattaché à Guardia Cybersecurity School</p>'

TEMPLATE = """<!doctype html>
<html lang="fr">
<head>
{head}
</head>
<body data-page="{page}">
<div id="root"><div class="loading"><div class="spin" role="status" aria-label="Chargement"></div></div></div>
<div class="toasts" id="toasts" aria-live="polite"></div>
{nonoff}
<noscript><p style="padding:20px">Guardia_Rev a besoin de JavaScript. <a href="mentions-legales.html">Mentions légales</a> · <a href="confidentialite.html">Confidentialité</a> · <a href="cgu.html">CGU</a></p></noscript>
<script src="assets/config.js?v={v}"></script>
{data}<script src="assets/app.js?v={v}"></script>
<script src="assets/motion.js?v={v}"></script>
</body>
</html>
"""

LEGAL_TEMPLATE = """<!doctype html>
<html lang="fr">
<head>
{head}
</head>
<body class="legal-page">
<header class="legal-top"><a class="legal-brand" href="index.html"><span class="brand-mark" aria-hidden="true"><svg width="20" height="20" viewBox="8 8 32 32"><path d="M33.2 14.8A13 13 0 1 0 37 24H29.5" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></span><b>Guardia_Rev</b></a><a class="btn sm" href="index.html">Retour au site</a></header>
<main class="legal" id="main">
{body}
</main>
<footer class="legal-foot">{links}<br>Guardia_Rev v{v} · Titan_gp1 · Site d'étudiant non officiel, non rattaché à Guardia Cybersecurity School</footer>
{nonoff}
</body>
</html>
"""

LINKS = ('<a href="mentions-legales.html">Mentions légales</a> · <a href="confidentialite.html">Confidentialité</a> · '
         '<a href="cgu.html">Conditions d\'utilisation</a> · <a href="fiabilite.html">Sources</a>')


def head(title, desc, file, ogtitle, ogdesc):
    return HEAD.format(csp=CSP, title=title, desc=desc, v=VERSION, site=SITE, file=file, ogtitle=ogtitle, ogdesc=ogdesc, headjs=HEAD_JS)


ACCUEIL_DESC = "Cours, QCM corrigés, cartes à répétition espacée, planning de révision, Labo DevSecOps, partiels blancs, agenda de la promo, XP et défis entre étudiants de Guardia (GCS1)."

for file, page, title, desc, data in PAGES:
    scripts = "".join(f'<script src="assets/data/{d}.js?v={VERSION}"></script>\n' for d in DATA) if data else ""
    og = "Guardia_Rev · Révisions des partiels GCS1" if page == "accueil" else f"{title} · Guardia_Rev"
    ogd = ACCUEIL_DESC if page in ("accueil", "connexion") else desc
    h = head(title, desc, "" if file == "index.html" else file, og, ogd)
    (ROOT / file).write_text(TEMPLATE.format(head=h, page=page, nonoff=NONOFF, v=VERSION, data=scripts), encoding="utf-8")
    print("écrit", file)

for file, title, desc, body in LEGAL:
    h = head(title, desc, file, f"{title} · Guardia_Rev", desc)
    (ROOT / file).write_text(LEGAL_TEMPLATE.format(head=h, body=body.strip(), links=LINKS, v=VERSION, nonoff=NONOFF), encoding="utf-8")
    print("écrit", file)

# Moteurs de recherche : rien à indexer (site réservé aux étudiants).
(ROOT / "robots.txt").write_text("# Guardia_Rev : site réservé aux étudiants, rien à indexer.\nUser-agent: *\nDisallow: /\n", encoding="utf-8")
# Signalement des failles (RFC 9116).
(ROOT / ".well-known").mkdir(exist_ok=True)
(ROOT / ".well-known" / "security.txt").write_text(
    f"# Une faille sur Guardia_Rev ? Merci de la signaler sans l'exploiter.\n"
    f"Contact: mailto:{legal.CONTACT}\n"
    "Expires: 2027-11-30T00:00:00.000Z\n"
    "Preferred-Languages: fr, en\n"
    f"Canonical: {SITE}/.well-known/security.txt\n"
    f"Policy: {SITE}/cgu.html\n", encoding="utf-8")
print("écrit robots.txt et .well-known/security.txt")
