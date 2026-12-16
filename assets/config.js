/* Guardia_Rev · configuration.
   firebase : collez ici l'objet firebaseConfig de l'application Web (console Firebase > Paramètres du projet).
   Ces valeurs sont publiques par conception : la sécurité vient des règles Firestore (firebase/firestore.rules).
   Tant que firebase vaut null, le site tourne en « mode local » : les comptes restent dans ce navigateur. */
window.GR_CONFIG = {
  domain: 'guardiaschool.fr',
  /* Adresses interdites : empreintes SHA-256 de l'email en minuscules (les adresses ne sont pas publiées en clair).
     Doit rester aligné sur la fonction banned() de firebase/firestore.rules. */
  blocked: [],
  /* Comptes « Pédagogie » : badge Pédagogie, hors classement, sinon comme un étudiant. Empreintes SHA-256 de l'email
     en minuscules. Doit rester aligné sur la fonction staff() de firebase/firestore.rules. */
  staff: ['964d41cc273d38ca844661c55bf0943082a9006c181e70a47e6c9098aba439d5'],
  firebase: {
    apiKey: 'AIzaSyAZVEPFapmL7cKCyvM1x_GPase23cy7lV8',
    authDomain: 'guardiarev.firebaseapp.com',
    projectId: 'guardiarev',
    storageBucket: 'guardiarev.firebasestorage.app',
    messagingSenderId: '315075905449',
    appId: '1:315075905449:web:b54bbb0482262db4c7a6b8'
  }
};
