/* Guardia_Rev · niveaux d'apprentissage : 1 = Bases, 2 = Intermédiaire, 3 = Avancé.
   fiche[i] / exos[i] : niveau de la section ou de l'exercice n° i (même ordre que dans le fichier de la matière).
   ordre : ordre d'affichage des sections (facultatif) ; par défaut, l'ordre du fichier.
   Les QCM : niveau donné par « lv » dans la question, sinon calculé (sujets type examen et réponses multiples = Avancé,
   lecture de code = au moins Intermédiaire, le reste réparti entre Bases et Intermédiaire dans l'ordre du fichier).
   Pour changer le niveau d'une section, modifier seulement ce fichier. */
window.GR=window.GR||{subjects:[]};
GR.levels={
  isr:{
    fiche:[1,1,2,2,1,1,2,2,2,1,3,1,3,1],
    ordre:[0,13,1,11,4,5,9, 2,3,6,7,8, 10,12],
    exos:[3,3,3,3,2,2,2,3,2]
  },
  supervision:{
    fiche:[1,2,2,3,1,3,2,1,1,2,3,2],
    ordre:[0,4,7,8, 1,2,6,9,11, 3,5,10],
    exos:[3,3,3,3,3,3,3,3,2]
  },
  fondamentaux:{
    fiche:[1,1,2,2,3,1,3,3,1],
    ordre:[0,1,5,8, 2,3, 4,6,7],
    exos:[1,2]
  },
  devsecops:{
    fiche:[1,1,2,2,1,2,1,1,3,1,3,3,2,1,1],
    ordre:[0,1,13,7,6,4,9,14, 2,12,3,5, 8,10,11],
    exos:[2,3,2,3,2,2,2]
  },
  web:{
    fiche:[1,1,2,1,2,3,3],
    ordre:[0,1,3, 2,4, 5,6],
    exos:[1,2]
  },
  incident:{
    fiche:[1,1,1,2,2,2,2,3,3,2,3,3,1,2],
    ordre:[0,1,2,12, 3,4,5,6,9,13, 7,8,10,11],
    exos:[2,3,3,3,2]
  },
  anglais:{
    fiche:[1,1,2,2,3],
    exos:[2,2]
  },
  js:{
    fiche:[1,2,2,1,1,1,2,2,2,3,3,3,1,1, 2,1,2,2,2,3, 1,2,2,3, 1,2,2,3],
    ordre:[12,13,3,4,5,0, 6,7,8,1,2, 9,10,11, 14,15,16,17,18,19, 20,21,22,23, 24,25,26,27],
    exos:[1,2,2,3,3,3,1,1, 1,2,2,2,3, 1,2,2,2,2,2, 1,2,1,2,3,3]
  },
  secure:{
    fiche:[1,1,1,1,2,2,2,2,2,3,3,3],
    exos:[1,3,2,2,3,1]
  }
};
