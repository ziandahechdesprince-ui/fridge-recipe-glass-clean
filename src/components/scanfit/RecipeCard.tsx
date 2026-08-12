import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Clock, ChefHat, Heart, Leaf } from "lucide-react";
import type { Recipe } from "@/data/scanfit";
import { useScanFit } from "@/lib/scanfit-store";

export function RecipeCard({ recipe, index = 0 }: { recipe: Recipe; index?: number }) {
  const { favorites, toggleFavorite } = useScanFit();
  const isFav = favorites.includes(recipe.id);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden rounded-[2rem] glass shadow-float backdrop-blur-xl"
    >
      <div className="relative h-52">
        <img
          src={recipe.image}
          alt={recipe.title}
          width={1024}
          height={768}
          loading="lazy"
          className="size-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/10 to-transparent" />

        <motion.button
          type="button"
          onClick={() => toggleFavorite(recipe.id)}
          whileTap={{ scale: 0.8 }}
          aria-label={isFav ? "Retirer des favoris" : "Ajouter aux favoris"}
          aria-pressed={isFav}
          className="absolute right-3 top-3 flex size-10 items-center justify-center rounded-full bg-background/25 backdrop-blur-md"
        >
          <Heart
            className={"size-5 " + (isFav ? "fill-primary text-primary" : "text-background")}
            strokeWidth={2}
          />
        </motion.button>

        {recipe.usesFromFridge.length > 0 && (
          <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold text-accent-foreground">
            <Leaf className="size-3" />
            {recipe.usesFromFridge.length} aliments sauvés
          </span>
        )}

        <div className="absolute inset-x-0 bottom-0 p-4">
          <h3 className="title-ios text-[21px] text-background">
            {recipe.title}
          </h3>
          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[12px] font-medium text-background/85">
            <span className="inline-flex items-center gap-1">
              <Clock className="size-3.5" /> {recipe.time}
            </span>
            <span className="inline-flex items-center gap-1">
              <ChefHat className="size-3.5" /> {recipe.difficulty}
            </span>
            <span>{recipe.kcal}</span>
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2">
          {recipe.usesFromFridge.map((i) => (
            <span
              key={i}
              className="shrink-0 rounded-full bg-basil-soft px-2.5 py-1 text-[12px] font-semibold text-basil"
            >
              {i}
            </span>
          ))}
        </div>
        <Link
          to="/recette/$recipeId"
          params={{ recipeId: recipe.id }}
          className="mt-2 flex w-full items-center justify-center rounded-2xl bg-secondary py-3 text-[15px] font-semibold tracking-tight text-foreground transition-transform active:scale-95"
        >
          Voir la recette
        </Link>
      </div>
    </motion.article>
  );
}
