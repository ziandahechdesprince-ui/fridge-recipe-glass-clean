import omelette from "@/assets/recipe-omelette.jpg";
import curry from "@/assets/recipe-curry.jpg";
import pates from "@/assets/recipe-pates.jpg";
import tartine from "@/assets/recipe-tartine.jpg";
import riz from "@/assets/recipe-riz.jpg";
import soupe from "@/assets/recipe-soupe.jpg";
import wrap from "@/assets/recipe-wrap.jpg";
import gratin from "@/assets/recipe-gratin.jpg";

export type Difficulty = "Facile" | "Moyen" | "Avancé";

export type Recipe = {
  id: string;
  title: string;
  image: string;
  time: string;
  minutes: number;
  difficulty: Difficulty;
  servings: number;
  rating: number;
  kcal: string;
  tags: string[];
  /** Ingredients coming from the fridge scan. */
  usesFromFridge: string[];
  ingredients: string[];
  missing: string[];
  steps: string[];
};

export type DetectedFood = {
  id: string;
  emoji: string;
  name: string;
  qty: string;
};

export const DETECTED_FOODS: DetectedFood[] = [
  { id: "d1", emoji: "🥚", name: "Œufs", qty: "x4" },
  { id: "d2", emoji: "🍅", name: "Tomates", qty: "x3" },
  { id: "d3", emoji: "🥬", name: "Épinards", qty: "1 sachet" },
  { id: "d4", emoji: "🧀", name: "Fromage", qty: "120 g" },
  { id: "d5", emoji: "🥕", name: "Carottes", qty: "x3" },
  { id: "d6", emoji: "🥑", name: "Avocat", qty: "x1" },
];

export type RescueFood = {
  emoji: string;
  name: string;
  days: number;
};

export const RESCUE_FOODS: RescueFood[] = [
  { emoji: "🥬", name: "Épinards", days: 1 },
  { emoji: "🍅", name: "Tomates", days: 2 },
  { emoji: "🥑", name: "Avocat", days: 2 },
];

export const QUICK_FILTERS = [
  { id: "rapide", emoji: "⚡", label: "15 min" },
  { id: "vegetarien", emoji: "🌱", label: "Végétarien" },
  { id: "perte", emoji: "🔥", label: "Perte de poids" },
  { id: "masse", emoji: "💪", label: "Prise de masse" },
  { id: "equilibre", emoji: "⚖️", label: "Équilibré" },
];

export const PREMIUM_FILTERS = [
  "Vegan",
  "Pescétarien",
  "Sans gluten",
  "Sans lactose",
  "Riche en protéines",
  "Faible en calories",
  "Petit budget",
  "Moins de 10 min",
];

export const RECIPES: Recipe[] = [
  {
    id: "omelette-gratinee",
    title: "Omelette gratinée",
    image: omelette,
    time: "15 min",
    minutes: 15,
    difficulty: "Facile",
    servings: 2,
    rating: 4.8,
    kcal: "380 kcal",
    tags: ["vegetarien", "rapide", "equilibre", "masse"],
    usesFromFridge: ["Œufs", "Tomates", "Épinards", "Fromage"],
    ingredients: [
      "4 œufs",
      "3 tomates",
      "1 poignée d'épinards",
      "120 g de fromage râpé",
      "1 c. à s. d'huile d'olive",
      "Sel, poivre",
    ],
    missing: ["Parmesan", "Huile d'olive"],
    steps: [
      "Préchauffez le four en mode gril à 220 °C.",
      "Battez les œufs avec le sel et le poivre jusqu'à ce qu'ils moussent légèrement.",
      "Faites tomber les épinards 2 minutes dans une poêle huilée, ajoutez les tomates en dés.",
      "Versez les œufs, laissez prendre 4 minutes à feu doux.",
      "Parsemez de fromage et passez 3 minutes sous le gril jusqu'à coloration dorée.",
    ],
  },
  {
    id: "curry-legumes",
    title: "Curry de légumes",
    image: curry,
    time: "25 min",
    minutes: 25,
    difficulty: "Facile",
    servings: 3,
    rating: 4.6,
    kcal: "450 kcal",
    tags: ["vegetarien", "equilibre"],
    usesFromFridge: ["Carottes", "Tomates", "Épinards"],
    ingredients: [
      "3 carottes",
      "2 tomates",
      "1 poignée d'épinards",
      "200 g de pois chiches",
      "20 cl de lait de coco",
      "1 c. à c. de curry",
    ],
    missing: ["Lait de coco", "Curry en poudre"],
    steps: [
      "Taillez les carottes en rondelles et les tomates en quartiers.",
      "Faites revenir les carottes 5 minutes avec le curry.",
      "Ajoutez les tomates, les pois chiches et le lait de coco.",
      "Laissez mijoter 15 minutes à couvert.",
      "Incorporez les épinards en fin de cuisson et servez.",
    ],
  },
  {
    id: "pates-cremeuses",
    title: "Pâtes crémeuses aux légumes",
    image: pates,
    time: "20 min",
    minutes: 20,
    difficulty: "Facile",
    servings: 2,
    rating: 4.7,
    kcal: "520 kcal",
    tags: ["vegetarien", "masse"],
    usesFromFridge: ["Tomates", "Fromage", "Épinards"],
    ingredients: [
      "200 g de pâtes",
      "3 tomates",
      "1 poignée d'épinards",
      "80 g de fromage",
      "10 cl de crème",
      "1 gousse d'ail",
    ],
    missing: ["Crème fraîche", "Parmesan"],
    steps: [
      "Faites cuire les pâtes al dente dans un grand volume d'eau salée.",
      "Faites revenir l'ail et les tomates 5 minutes.",
      "Ajoutez la crème et le fromage, mélangez jusqu'à obtenir une sauce nappante.",
      "Incorporez les épinards puis les pâtes égouttées.",
      "Servez immédiatement avec un tour de moulin à poivre.",
    ],
  },
  {
    id: "tartine-avocat",
    title: "Tartine avocat œuf",
    image: tartine,
    time: "10 min",
    minutes: 10,
    difficulty: "Facile",
    servings: 1,
    rating: 4.9,
    kcal: "320 kcal",
    tags: ["vegetarien", "rapide", "perte"],
    usesFromFridge: ["Avocat", "Œufs"],
    ingredients: ["1 avocat", "1 œuf", "2 tranches de pain", "Citron", "Piment doux"],
    missing: ["Pain de campagne"],
    steps: [
      "Écrasez l'avocat avec un filet de citron, du sel et du poivre.",
      "Pochez l'œuf 3 minutes dans une eau frémissante vinaigrée.",
      "Toastez le pain puis étalez l'avocat.",
      "Déposez l'œuf poché et saupoudrez de piment doux.",
    ],
  },
  {
    id: "riz-saute",
    title: "Riz sauté anti-gaspi",
    image: riz,
    time: "18 min",
    minutes: 18,
    difficulty: "Facile",
    servings: 2,
    rating: 4.5,
    kcal: "460 kcal",
    tags: ["rapide", "equilibre"],
    usesFromFridge: ["Carottes", "Œufs"],
    ingredients: ["300 g de riz cuit", "2 carottes", "2 œufs", "Sauce soja", "Oignon"],
    missing: ["Sauce soja"],
    steps: [
      "Taillez les carottes et l'oignon en petits dés.",
      "Saisissez-les 5 minutes à feu vif dans un wok.",
      "Ajoutez le riz froid et faites sauter 5 minutes.",
      "Poussez le riz sur le côté, brouillez les œufs puis mélangez.",
      "Déglacez à la sauce soja et servez chaud.",
    ],
  },
  {
    id: "soupe-legumes-rotis",
    title: "Soupe de légumes rôtis",
    image: soupe,
    time: "40 min",
    minutes: 40,
    difficulty: "Moyen",
    servings: 4,
    rating: 4.4,
    kcal: "240 kcal",
    tags: ["vegetarien", "perte", "equilibre"],
    usesFromFridge: ["Carottes", "Tomates"],
    ingredients: ["4 carottes", "4 tomates", "1 oignon", "Bouillon de légumes", "Thym"],
    missing: ["Bouillon de légumes"],
    steps: [
      "Enfournez les légumes coupés 25 minutes à 200 °C avec le thym.",
      "Transférez-les dans une casserole et couvrez de bouillon.",
      "Mixez finement jusqu'à obtenir une texture veloutée.",
      "Rectifiez l'assaisonnement et servez avec un filet d'huile d'olive.",
    ],
  },
  {
    id: "wrap-vegetarien",
    title: "Wrap végétarien",
    image: wrap,
    time: "12 min",
    minutes: 12,
    difficulty: "Facile",
    servings: 2,
    rating: 4.3,
    kcal: "390 kcal",
    tags: ["vegetarien", "rapide", "perte"],
    usesFromFridge: ["Avocat", "Tomates", "Carottes"],
    ingredients: ["2 tortillas", "1 avocat", "2 tomates", "1 carotte", "Yaourt grec"],
    missing: ["Tortillas"],
    steps: [
      "Râpez la carotte et tranchez les tomates et l'avocat.",
      "Tartinez les tortillas de yaourt grec assaisonné.",
      "Disposez les légumes au centre.",
      "Roulez serré, coupez en deux en biais.",
    ],
  },
  {
    id: "gratin-courgettes",
    title: "Gratin de courgettes",
    image: gratin,
    time: "35 min",
    minutes: 35,
    difficulty: "Moyen",
    servings: 4,
    rating: 4.6,
    kcal: "410 kcal",
    tags: ["vegetarien", "equilibre", "masse"],
    usesFromFridge: ["Fromage", "Œufs"],
    ingredients: ["3 courgettes", "2 œufs", "100 g de fromage", "10 cl de crème", "Muscade"],
    missing: ["Courgettes", "Muscade"],
    steps: [
      "Émincez les courgettes en rondelles fines et faites-les dégorger.",
      "Mélangez les œufs, la crème, le fromage et la muscade.",
      "Alternez couches de courgettes et appareil dans un plat.",
      "Enfournez 30 minutes à 190 °C jusqu'à ce que le dessus soit doré.",
    ],
  },
];

/** Recipes returned by a scan (mock AI output). */
export const SCAN_RESULT_IDS = ["omelette-gratinee", "curry-legumes", "pates-cremeuses"];

export function getRecipe(id: string) {
  return RECIPES.find((r) => r.id === id);
}
