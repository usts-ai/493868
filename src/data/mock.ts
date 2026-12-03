export const KPIS = [
  { id: 'ca', label: "Chiffre d'affaires", value: 186420, suffix: ' €', delta: 12.4, tone: 'green' },
  { id: 'cmd', label: 'Commandes du mois', value: 1248, suffix: '', delta: 8.1, tone: 'blue' },
  { id: 'prod', label: 'Producteurs actifs', value: 186, suffix: '', delta: 4.6, tone: 'teal' },
  { id: 'acheteurs', label: 'Acheteurs actifs', value: 3420, suffix: '', delta: 15.2, tone: 'purple' },
];

export const SALES_SERIES = [
  { mois: 'Jan', ca: 98000, commandes: 720 },
  { mois: 'Fév', ca: 105000, commandes: 780 },
  { mois: 'Mar', ca: 118000, commandes: 860 },
  { mois: 'Avr', ca: 124000, commandes: 910 },
  { mois: 'Mai', ca: 132000, commandes: 980 },
  { mois: 'Juin', ca: 141000, commandes: 1050 },
  { mois: 'Juil', ca: 156000, commandes: 1120 },
  { mois: 'Août', ca: 149000, commandes: 1080 },
  { mois: 'Sep', ca: 162000, commandes: 1160 },
  { mois: 'Oct', ca: 171000, commandes: 1210 },
  { mois: 'Nov', ca: 179000, commandes: 1230 },
  { mois: 'Déc', ca: 186420, commandes: 1248 },
];

export const CATEGORIES = [
  { name: 'Légumes', value: 34, color: '#0A7A4B' },
  { name: 'Fruits', value: 22, color: '#FF6F00' },
  { name: 'Produits laitiers', value: 18, color: '#007BFF' },
  { name: 'Viandes', value: 14, color: '#7B1FA2' },
  { name: 'Épicerie', value: 12, color: '#40E0D0' },
];

export const SPACES = [
  {
    id: 'acheteurs',
    title: 'Espace acheteurs',
    desc: 'Parcourir les paniers locaux, suivre les livraisons et fidéliser les producteurs proches.',
    users: 3420,
    color: '#007BFF',
  },
  {
    id: 'producteurs',
    title: 'Espace producteurs',
    desc: 'Gérer les stocks, les prix, les créneaux de retrait et la vitrine des produits frais.',
    users: 186,
    color: '#0A7A4B',
  },
  {
    id: 'admin',
    title: "Espace administration",
    desc: 'Piloter utilisateurs, commandes, paramètres plateforme et conformité RGPD.',
    users: 12,
    color: '#7B1FA2',
  },
];

export const PRODUCERS = [
  {
    id: 1,
    name: 'Ferme des Collines',
    region: 'Isère',
    products: 48,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800&q=80',
  },
  {
    id: 2,
    name: 'Verger Saint-Martin',
    region: 'Drôme',
    products: 32,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1607305387299-a3d9611cd469?w=800&q=80',
  },
  {
    id: 3,
    name: 'Maraîchage du Lac',
    region: 'Savoie',
    products: 61,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80',
  },
  {
    id: 4,
    name: 'Fromagerie Alpine',
    region: 'Haute-Savoie',
    products: 24,
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&q=80',
  },
];

export const ORDERS = [
  { id: 'CMD-2841', client: 'Cantine Les Lilas', total: 428.5, status: 'Livrée', date: '02 déc.' },
  { id: 'CMD-2840', client: 'Épicerie Verte', total: 196.2, status: 'En cours', date: '02 déc.' },
  { id: 'CMD-2839', client: 'AMAP Horizon', total: 612.0, status: 'Préparation', date: '01 déc.' },
  { id: 'CMD-2838', client: 'Restaurant Terra', total: 354.8, status: 'Livrée', date: '01 déc.' },
  { id: 'CMD-2837', client: 'Biocoop Centrale', total: 889.4, status: 'Expédiée', date: '30 nov.' },
  { id: 'CMD-2836', client: 'Famille Moreau', total: 67.9, status: 'Livrée', date: '30 nov.' },
];

export const PRODUCTS = [
  {
    id: 1,
    name: 'Panier légumes de saison',
    producer: 'Maraîchage du Lac',
    price: 24.9,
    stock: 86,
    image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800&q=80',
  },
  {
    id: 2,
    name: 'Tomates cœur de bœuf',
    producer: 'Verger Saint-Martin',
    price: 4.5,
    stock: 210,
    image: 'https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?w=800&q=80',
  },
  {
    id: 3,
    name: 'Sélection marché local',
    producer: 'Ferme des Collines',
    price: 18.0,
    stock: 54,
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80',
  },
  {
    id: 4,
    name: 'Herbes aromatiques fraîches',
    producer: 'Ferme des Collines',
    price: 3.2,
    stock: 140,
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80',
  },
  {
    id: 5,
    name: 'Légumes racines bio',
    producer: 'Maraîchage du Lac',
    price: 12.5,
    stock: 97,
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80',
  },
  {
    id: 6,
    name: 'Fruits du verger',
    producer: 'Verger Saint-Martin',
    price: 9.8,
    stock: 128,
    image: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?w=800&q=80',
  },
];

export const NAV_ITEMS = [
  { id: 'overview', label: "Vue d'ensemble" },
  { id: 'orders', label: 'Commandes' },
  { id: 'producers', label: 'Producteurs' },
  { id: 'products', label: 'Produits' },
  { id: 'spaces', label: 'Espaces' },
];

export const FOOTER_LINKS = {
  plateforme: ['Fonctionnalités', 'Tarifs', 'Sécurité', 'Migration'],
  ressources: ['Documentation', 'API', 'Statut', 'Support'],
  legal: ['Mentions légales', 'Confidentialité', 'RGPD', 'CGU'],
};
