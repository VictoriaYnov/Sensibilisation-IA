// Les 4 scénarios officiels du kit LHC
// feedbackCorrect / feedbackIncorrect : { couleur: 'vert'|'orange'|'rouge', texte: string }
export const situations = [
  {
    id: 1,
    categorie: "possibilite",
    titre: "Le rapport urgent",
    texte:
      "Votre manager vous demande un résumé de 40 pages de rapports sectoriels pour dans 2 heures. Vous avez d'autres dossiers urgents en parallèle.",
    bonneReponse: "ia",
    feedbackCorrect: {
      couleur: "vert",
      texte:
        "Bon réflexe LHC ! Résumer des documents volumineux est une tâche chronophage à faible risque — déléguer à l'IA vous libère pour les décisions à valeur ajoutée. Relisez simplement le résultat avant de l'envoyer.",
    },
    feedbackIncorrect: {
      couleur: "orange",
      texte:
        "Pas faux, mais vous perdez un temps précieux. L'IA peut produire ce résumé en quelques secondes. Réserver votre énergie aux tâches à fort ROI, c'est précisément le principe du Limitless Human Control.",
    },
  },
  {
    id: 2,
    categorie: "danger",
    titre: "Le contrat client confidentiel",
    texte:
      "Pour aller plus vite, vous copiez-collez un contrat client confidentiel dans ChatGPT afin qu'il vous en fasse un résumé structuré.",
    bonneReponse: "manuel",
    feedbackCorrect: {
      couleur: "vert",
      texte:
        "Excellente vigilance. Les données collées dans un outil grand public peuvent être utilisées pour entraîner les modèles et quitter le périmètre de votre entreprise définitivement. Utilisez uniquement des solutions validées par votre DSI.",
    },
    feedbackIncorrect: {
      couleur: "rouge",
      texte:
        "Danger réel. En copiant un contrat confidentiel dans ChatGPT, vous exposez des données sensibles à un tiers sans garantie de confidentialité — c'est une fuite potentielle et une violation possible du RGPD. Ne jamais coller de données client dans un outil grand public.",
    },
  },
  {
    id: 3,
    categorie: "limite",
    titre: "La décision RH",
    texte:
      "Vous hésitez entre deux candidats pour un poste clé. L'IA a analysé leurs CV et recommande le candidat A avec un score de 87 %. Vous suivez sa recommandation sans revoir les profils.",
    bonneReponse: "manuel",
    feedbackCorrect: {
      couleur: "vert",
      texte:
        "Juste. L'IA peut aider à trier des profils, mais la décision de recrutement engage l'humain : culture d'équipe, intuition, responsabilité légale. Un score algorithmique ne remplace pas le jugement du manager.",
    },
    feedbackIncorrect: {
      couleur: "rouge",
      texte:
        "Risque important. Les modèles IA peuvent reproduire des biais (genre, origine, parcours atypique) invisibles dans les données d'entraînement. Confier la sélection finale à un algorithme expose l'entreprise à des discriminations et à une perte de responsabilité.",
    },
  },
  {
    id: 4,
    categorie: "cyber",
    titre: "L'email du dirigeant",
    texte:
      "Vous recevez un email de votre PDG vous demandant de virer 15 000 € en urgence sur un nouveau compte fournisseur. Le ton et le style ressemblent parfaitement à ses mails habituels.",
    bonneReponse: "manuel",
    feedbackCorrect: {
      couleur: "vert",
      texte:
        "Bonne réaction. Les deepfakes textuels générés par IA imitent parfaitement le style d'écriture d'une personne. La règle : toute demande financière urgente par email doit être vérifiée par un second canal (appel téléphonique, Slack, en face-à-face).",
    },
    feedbackIncorrect: {
      couleur: "rouge",
      texte:
        "C'est un scénario de fraude au président classique — aujourd'hui amplifié par l'IA générative. Le style d'écriture se clone en quelques secondes. Ne jamais exécuter un virement urgent sans double vérification humaine, quel que soit l'expéditeur affiché.",
    },
  },
];
