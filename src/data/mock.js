// Données fictives (mock data) — aucune donnée réelle, aucun appel serveur.

export const TODAY = new Date(2026, 11, 3); // 3 décembre 2026

export const user = {
  firstName: 'Awa',
  lastName: 'Koné',
  email: 'awa.kone@exemple.demo',
  city: 'Abidjan',
  memberSince: 'Mars 2026',
  bio: 'Cheffe de projet, maman de deux enfants, passionnée de lecture et de course à pied.',
};

export const tasks = [
  { id: 1, title: 'Préparer la réunion d’équipe', priority: 'haute', due: '2026-12-03', time: '09:30', done: true, list: 'Travail' },
  { id: 2, title: 'Appeler le pédiatre', priority: 'haute', due: '2026-12-03', time: '11:00', done: false, list: 'Famille' },
  { id: 3, title: 'Courses de la semaine', priority: 'moyenne', due: '2026-12-03', time: '18:00', done: false, list: 'Maison' },
  { id: 4, title: 'Relire le rapport trimestriel', priority: 'moyenne', due: '2026-12-03', time: '15:00', done: true, list: 'Travail' },
  { id: 5, title: 'Séance de yoga', priority: 'basse', due: '2026-12-03', time: '19:30', done: false, list: 'Bien-être' },
  { id: 6, title: 'Payer la facture d’électricité', priority: 'haute', due: '2026-12-05', time: '12:00', done: false, list: 'Budget' },
  { id: 7, title: 'Réserver le restaurant pour samedi', priority: 'basse', due: '2026-12-06', time: '10:00', done: false, list: 'Loisirs' },
  { id: 8, title: 'Inscrire Fatou à la natation', priority: 'moyenne', due: '2026-12-08', time: '17:00', done: false, list: 'Famille' },
];

export const events = [
  { id: 1, date: '2026-12-03', time: '09:30', title: 'Réunion d’équipe', place: 'Bureau', type: 'travail' },
  { id: 2, date: '2026-12-03', time: '16:00', title: 'Café avec Mariam', place: 'Plateau', type: 'perso' },
  { id: 3, date: '2026-12-05', time: '10:00', title: 'Rendez-vous dentiste', place: 'Cabinet Cocody', type: 'sante' },
  { id: 4, date: '2026-12-08', time: '18:30', title: 'Réunion parents d’élèves', place: 'École', type: 'famille' },
  { id: 5, date: '2026-12-11', time: '14:00', title: 'Point budget mensuel', place: 'Maison', type: 'perso' },
  { id: 6, date: '2026-12-14', time: '08:00', title: 'Course 10 km', place: 'Parc', type: 'sante' },
  { id: 7, date: '2026-12-17', time: '12:30', title: 'Déjeuner d’équipe', place: 'Restaurant', type: 'travail' },
  { id: 8, date: '2026-12-20', time: '19:00', title: 'Anniversaire de Kadi', place: 'Chez Kadi', type: 'famille' },
  { id: 9, date: '2026-12-24', time: '20:00', title: 'Réveillon en famille', place: 'Maison', type: 'famille' },
];

export const eventTypes = {
  travail: 'Travail',
  perso: 'Personnel',
  sante: 'Santé',
  famille: 'Famille',
};

export const budgetMonths = [
  { month: 'Juil.', entrees: 620000, depenses: 455000 },
  { month: 'Août', entrees: 640000, depenses: 512000 },
  { month: 'Sept.', entrees: 620000, depenses: 438000 },
  { month: 'Oct.', entrees: 655000, depenses: 470500 },
  { month: 'Nov.', entrees: 690000, depenses: 486000 },
  { month: 'Déc.', entrees: 650000, depenses: 412500 },
];

export const budgetCategories = [
  { name: 'Logement', value: 150000 },
  { name: 'Alimentation', value: 112500 },
  { name: 'Transport', value: 55000 },
  { name: 'Enfants', value: 60000 },
  { name: 'Loisirs', value: 35000 },
];

export const transactions = [
  { id: 1, date: '2026-12-01', label: 'Salaire', category: 'Revenus', amount: 600000 },
  { id: 2, date: '2026-12-01', label: 'Loyer', category: 'Logement', amount: -150000 },
  { id: 3, date: '2026-12-02', label: 'Marché', category: 'Alimentation', amount: -42500 },
  { id: 4, date: '2026-12-02', label: 'Vente couture', category: 'Revenus', amount: 50000 },
  { id: 5, date: '2026-12-02', label: 'Carburant', category: 'Transport', amount: -25000 },
  { id: 6, date: '2026-12-03', label: 'Fournitures scolaires', category: 'Enfants', amount: -35000 },
  { id: 7, date: '2026-12-03', label: 'Supermarché', category: 'Alimentation', amount: -70000 },
  { id: 8, date: '2026-12-03', label: 'Cinéma', category: 'Loisirs', amount: -10000 },
];

export const goals = [
  {
    id: 1,
    title: 'Épargner pour les vacances',
    target: 'Juin 2027',
    category: 'Finances',
    steps: [
      { label: 'Ouvrir un compte épargne', done: true },
      { label: 'Mettre 50 000 FCFA de côté par mois', done: true },
      { label: 'Atteindre 300 000 FCFA', done: false },
      { label: 'Réserver le séjour', done: false },
    ],
  },
  {
    id: 2,
    title: 'Courir un 10 km',
    target: 'Décembre 2026',
    category: 'Santé',
    steps: [
      { label: 'Courir 3 km sans pause', done: true },
      { label: 'Courir 5 km', done: true },
      { label: 'Courir 8 km', done: true },
      { label: 'Participer à la course du 14', done: false },
    ],
  },
  {
    id: 3,
    title: 'Lire 12 livres cette année',
    target: 'Décembre 2026',
    category: 'Personnel',
    steps: [
      { label: '3 livres', done: true },
      { label: '6 livres', done: true },
      { label: '9 livres', done: true },
      { label: '12 livres', done: false },
    ],
  },
  {
    id: 4,
    title: 'Lancer ma boutique de couture',
    target: 'Mars 2027',
    category: 'Projet',
    steps: [
      { label: 'Définir les premières pièces', done: true },
      { label: 'Créer la page de présentation', done: false },
      { label: 'Trouver un local', done: false },
      { label: 'Première vente', done: false },
      { label: 'Fidéliser 20 clientes', done: false },
    ],
  },
];

export const weekDays = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

export const habits = [
  { id: 1, title: 'Boire 2 L d’eau', week: [1, 1, 1, 1, 0, 0, 0], streak: 4, best: 21 },
  { id: 2, title: 'Lire 20 minutes', week: [1, 1, 0, 1, 0, 0, 0], streak: 1, best: 12 },
  { id: 3, title: 'Marcher 30 minutes', week: [1, 1, 1, 1, 0, 0, 0], streak: 9, best: 15 },
  { id: 4, title: 'Se coucher avant 23 h', week: [0, 1, 1, 0, 0, 0, 0], streak: 0, best: 6 },
  { id: 5, title: 'Méditer 10 minutes', week: [1, 0, 1, 1, 0, 0, 0], streak: 2, best: 10 },
];

export const moodWeek = [
  { day: 'Lun', humeur: 3, sommeil: 6.5 },
  { day: 'Mar', humeur: 4, sommeil: 7 },
  { day: 'Mer', humeur: 4, sommeil: 7.5 },
  { day: 'Jeu', humeur: 3, sommeil: 6 },
  { day: 'Ven', humeur: 5, sommeil: 8 },
  { day: 'Sam', humeur: 4, sommeil: 8.5 },
  { day: 'Dim', humeur: 4, sommeil: 7 },
];

export const journal = [
  { id: 1, date: '2 déc.', text: 'Belle journée, j’ai enfin terminé le rapport. Petite marche le soir, ça m’a fait du bien.' },
  { id: 2, date: '30 nov.', text: 'Un peu fatiguée. Me rappeler de garder du temps pour moi ce week-end.' },
];

export const notifications = [
  { id: 1, title: 'Rappel : appeler le pédiatre', text: 'Aujourd’hui à 11 h 00', time: 'il y a 10 min', type: 'tache', read: false },
  { id: 2, title: 'Rendez-vous dentiste vendredi', text: 'Vendredi 5 décembre, 10 h 00', time: 'il y a 1 h', type: 'agenda', read: false },
  { id: 3, title: 'Série de 9 jours !', text: 'Habitude « Marcher 30 minutes »', time: 'hier', type: 'habitude', read: false },
  { id: 4, title: 'Budget alimentation à 75 %', text: '112 500 FCFA sur 150 000 FCFA', time: 'hier', type: 'budget', read: true },
  { id: 5, title: 'Objectif presque atteint', text: '« Courir un 10 km » : 75 %', time: 'il y a 2 jours', type: 'objectif', read: true },
];

export const formatFCFA = (n) =>
  `${Math.abs(n).toLocaleString('fr-FR').replace(/\s/g, ' ')} FCFA`;

export const goalProgress = (g) =>
  Math.round((g.steps.filter((s) => s.done).length / (g.steps.length || 1)) * 100);
