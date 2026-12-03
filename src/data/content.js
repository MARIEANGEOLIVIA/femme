// Textes partagés par les trois propositions : seule l'identité graphique change.
import ChecklistRoundedIcon from '@mui/icons-material/ChecklistRounded';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import AccountBalanceWalletRoundedIcon from '@mui/icons-material/AccountBalanceWalletRounded';
import FlagRoundedIcon from '@mui/icons-material/FlagRounded';
import AutorenewRoundedIcon from '@mui/icons-material/AutorenewRounded';
import SpaRoundedIcon from '@mui/icons-material/SpaRounded';
import AccessTimeRoundedIcon from '@mui/icons-material/AccessTimeRounded';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import DevicesRoundedIcon from '@mui/icons-material/DevicesRounded';
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded';

export const brand = {
  name: 'FEMME+',
  signature: 'Votre assistante personnelle au quotidien.',
  motto: ['Organise', 'Planifie', 'Réalise'],
};

export const modules = [
  {
    key: 'taches',
    title: 'Tâches',
    icon: ChecklistRoundedIcon,
    short: 'Priorités, échéances et listes claires pour chaque journée.',
    long: 'Notez ce qui compte, classez par priorité et cochez au fil de la journée. Les échéances proches remontent automatiquement en haut de la liste.',
    points: ['Priorités haute, moyenne, basse', 'Échéances et rappels', 'Filtres par statut'],
  },
  {
    key: 'calendrier',
    title: 'Calendrier',
    icon: CalendarMonthRoundedIcon,
    short: 'Rendez-vous, événements et rappels réunis dans une vue.',
    long: 'Une vue mensuelle lisible pour vos rendez-vous personnels et professionnels, avec le détail de chaque journée en un clic.',
    points: ['Vue mensuelle', 'Détail du jour', 'Catégories colorées'],
  },
  {
    key: 'budget',
    title: 'Budget',
    icon: AccountBalanceWalletRoundedIcon,
    short: 'Entrées, dépenses et catégories suivies en FCFA.',
    long: 'Visualisez vos entrées et vos dépenses mois par mois, repérez les catégories qui pèsent le plus et gardez un œil sur votre solde.',
    points: ['Résumé mensuel en FCFA', 'Répartition par catégorie', 'Historique des opérations'],
  },
  {
    key: 'objectifs',
    title: 'Objectifs',
    icon: FlagRoundedIcon,
    short: 'Des étapes concrètes et une progression visible.',
    long: 'Découpez chaque objectif en étapes simples. La progression se met à jour à chaque étape franchie.',
    points: ['Étapes cochables', 'Jauge de progression', 'Date cible'],
  },
  {
    key: 'habitudes',
    title: 'Habitudes',
    icon: AutorenewRoundedIcon,
    short: 'Séries de jours et régularité, sans pression.',
    long: 'Suivez vos habitudes semaine après semaine et voyez vos séries de jours grandir, à votre rythme.',
    points: ['Suivi sur 7 jours', 'Séries en cours', 'Meilleure série'],
  },
  {
    key: 'bien-etre',
    title: 'Bien-être',
    icon: SpaRoundedIcon,
    short: 'Un espace calme pour noter votre humeur et vos pensées.',
    long: 'Un espace personnel et discret : humeur du jour, sommeil, hydratation et notes libres, pour prendre soin de soi simplement.',
    points: ['Humeur du jour', 'Sommeil et hydratation', 'Journal personnel'],
  },
];

export const advantages = [
  { icon: AccessTimeRoundedIcon, title: 'Du temps retrouvé', text: 'Tout votre quotidien au même endroit : moins de dispersion, plus de clarté.' },
  { icon: VisibilityRoundedIcon, title: 'Une vue d’ensemble', text: 'Tâches, rendez-vous et budget réunis sur un tableau de bord lisible.' },
  { icon: DevicesRoundedIcon, title: 'Partout avec vous', text: 'Une interface pensée pour le téléphone, la tablette et l’ordinateur.' },
  { icon: FavoriteRoundedIcon, title: 'À votre rythme', text: 'Des rappels doux et un espace bien-être pour avancer sans pression.' },
];

export const presentation = {
  title: 'Une seule application pour tout organiser',
  text: 'FEMME+ rassemble vos tâches, votre agenda, votre budget, vos objectifs, vos habitudes et votre bien-être dans un espace élégant et simple. Chaque matin, vous savez où vous en êtes ; chaque soir, vous mesurez le chemin parcouru.',
  figures: [
    { value: '6', label: 'modules réunis' },
    { value: '1', label: 'tableau de bord' },
    { value: '3', label: 'formats d’écran' },
  ],
};

export const contactInfo = {
  email: 'bonjour@femmeplus.demo',
  phone: '+225 07 00 00 00 00',
  address: 'Adresse de démonstration — Abidjan',
  hours: 'Lun – Ven, 9 h – 18 h',
};
