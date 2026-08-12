import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Clock, ChefHat, Users, Star, Heart, ShoppingCart, Check } from "lucide-react";
import { getRecipe } from "@/data/scanfit";
import { useScanFit } from "@/lib/scanfit-store";

export const Route = createFileRoute("/recette/$recipeId")({
  loader: ({ params }) => {
    const recipe = getRecipe(params.recipeId);
    if (!recipe) throw notFound();
    return { recipe };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Recette introuvable — ScanFit" }, { name: "robots", content: "noindex" }] };
    }
    const { recipe } = loaderData;
    const desc = `${recipe.title} — ${recipe.time}, ${recipe.difficulty}, ${recipe.kcal}. Une recette anti-gaspi générée par ScanFit.`;
    return {
      meta: [
        { title: `${recipe.title} — ScanFit` },
        { name: "description", content: desc },
        { property: "og:title", content: `${recipe.title} — ScanFit` },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: RecipeDetail,
});

function RecipeDetail() {
  const { recipe } = Route.useLoaderData();
  const navigate = useNavigate();
  const { favorites, toggleFavorite, addToHistory, addToShoppingList } = useScanFit();
  const [added, setAdded] = useState(false);
  const isFav = favorites.includes(recipe.id);

  const logged = useRef<string | null>(null);
  useEffect(() => {
    if (logged.current === recipe.id) return;
    logged.current = recipe.id;
    addToHistory(recipe.id);
  }, [recipe.id, addToHistory]);

  return (
    <main className="mesh-bg min-h-screen pb-32">
      <div className="relative h-[19rem]">
        <img
          src={recipe.image}
          alt={recipe.title}
          width={1024}
          height={768}
          className="size-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-foreground/30" />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 pt-[max(env(safe-area-inset-top),1rem)]">
          <button
            type="button"
            onClick={() => navigate({ to: "/" })}
            aria-label="Retour"
            className="flex size-10 items-center justify-center rounded-full bg-background/40 text-foreground backdrop-blur-md transition-transform active:scale-95"
          >
            <ArrowLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => toggleFavorite(recipe.id)}
            aria-pressed={isFav}
            aria-label={isFav ? "Retirer des favoris" : "Ajouter aux favoris"}
            className="flex size-10 items-center justify-center rounded-full bg-background/40 backdrop-blur-md transition-transform active:scale-90"
          >
            <Heart className={"size-5 " + (isFav ? "fill-primary text-primary" : "text-foreground")} />
          </button>
        </div>
      </div>

      <div className="mx-auto -mt-12 w-full max-w-md px-5">
        <h1 className="text-[28px] font-bold leading-tight tracking-tight text-foreground">
          {recipe.title}
        </h1>

        <div className="mt-3 grid grid-cols-4 gap-2">
          {[
            { icon: Clock, value: recipe.time },
            { icon: ChefHat, value: recipe.difficulty },
            { icon: Users, value: `${recipe.servings} pers.` },
            { icon: Star, value: recipe.rating.toFixed(1) },
          ].map(({ icon: Icon, value }) => (
            <div
              key={value}
              className="glass flex flex-col items-center gap-1 rounded-2xl px-1 py-2.5 text-center"
            >
              <Icon className="size-4 text-primary" />
              <span className="text-[12px] font-semibold text-foreground">{value}</span>
            </div>
          ))}
        </div>

        <section className="mt-6">
          <h2 className="text-[18px] font-bold tracking-tight text-foreground">
            Depuis votre frigo
          </h2>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {recipe.usesFromFridge.map((i: string) => (
              <span
                key={i}
                className="rounded-full bg-basil-soft px-3 py-1.5 text-[13px] font-semibold text-basil"
              >
                {i}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="text-[18px] font-bold tracking-tight text-foreground">Ingrédients</h2>
          <ul className="glass mt-2.5 divide-y divide-border rounded-3xl px-5 py-1">
            {recipe.ingredients.map((i: string) => (
              <li key={i} className="py-3 text-[15px] text-foreground">
                {i}
              </li>
            ))}
          </ul>
        </section>

        {recipe.missing.length > 0 && (
          <section className="mt-6">
            <h2 className="text-[18px] font-bold tracking-tight text-foreground">
              Il vous manque
            </h2>
            <div className="glass mt-2.5 rounded-3xl p-5">
              <div className="flex flex-wrap gap-2">
                {recipe.missing.map((m: string) => (
                  <span
                    key={m}
                    className="rounded-full bg-secondary px-3 py-1.5 text-[13px] font-semibold text-foreground"
                  >
                    {m}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  addToShoppingList(recipe.missing);
                  setAdded(true);
                }}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-accent py-3 text-[15px] font-semibold tracking-tight text-accent-foreground transition-transform active:scale-95"
              >
                {added ? <Check className="size-4" /> : <ShoppingCart className="size-4" />}
                {added ? "Ajouté à votre liste" : "Ajouter à ma liste de courses"}
              </button>
            </div>
          </section>
        )}

        <section className="mt-6">
          <h2 className="text-[18px] font-bold tracking-tight text-foreground">Préparation</h2>
          <ol className="mt-2.5 space-y-3">
            {recipe.steps.map((s: string, i: number) => (
              <li key={s} className="glass flex gap-3 rounded-3xl p-4">
                <span className="gradient-primary flex size-7 shrink-0 items-center justify-center rounded-full text-[13px] font-bold text-primary-foreground">
                  {i + 1}
                </span>
                <p className="min-w-0 text-[15px] leading-relaxed text-foreground">{s}</p>
              </li>
            ))}
          </ol>
        </section>

        <Link
          to="/"
          className="mt-6 flex w-full items-center justify-center rounded-3xl bg-secondary py-3.5 text-[15px] font-semibold tracking-tight text-foreground transition-transform active:scale-95"
        >
          Retour au générateur
        </Link>
      </div>
    </main>
  );
}
