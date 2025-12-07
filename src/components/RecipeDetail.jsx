import { useParams, Link } from "react-router-dom";
import data from "../data.json";

export default function RecipeDetail() {
  const { id } = useParams();
  const recipe = data.find((r) => r.id === parseInt(id));

  if (!recipe) return <p>Recipe not found</p>;

  return (
    <div className="container mx-auto p-4">
      <Link to="/" className="text-blue-500">← Back to Recipes</Link>
      <h1 className="text-3xl font-bold mt-4">{recipe.title}</h1>
      <img src={recipe.image} alt={recipe.title} className="w-full h-64 object-cover rounded mt-4" />
      <h2 className="text-2xl font-semibold mt-4">Ingredients</h2>
      <ul className="list-disc list-inside">
        {recipe.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
      </ul>
      <h2 className="text-2xl font-semibold mt-4">Steps</h2>
      <ol className="list-decimal list-inside">
        {recipe.steps.map((step, i) => <li key={i}>{step}</li>)}
      </ol>
    </div>
  );
}
