import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function RecipeDetails() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);

  useEffect(() => {
    async function fetchRecipe() {
      try {
        const res = await axios.get(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );
        setMeal(res.data.meals[0]);
      } catch (err) {
        console.error("Error fetching recipe details", err);
      }
    }
    fetchRecipe();
  }, [id]);

  if (!meal) return <p className="p-6">Loading recipe details...</p>;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Title */}
      <h1 className="text-3xl font-bold text-center">{meal.strMeal}</h1>

      {/* Image */}
        <img
        src={meal.strMealThumb}
        alt={meal.strMeal}
        className="my-6 rounded-xl mx-auto"
        style={{ width: "400px", height: "300px", objectFit: "cover" }}
        />


      {/* Info */}
      <div className="flex flex-wrap gap-6 mb-6 text-gray-700 justify-center">
        <p><strong>Category:</strong> {meal.strCategory}</p>
        <p><strong>Area:</strong> {meal.strArea}</p>
      </div>

      {/* Instructions */}
      <h2 className="text-xl font-semibold mb-2">Instructions</h2>
      <p className="leading-relaxed">{meal.strInstructions}</p>

      {/* YouTube Link */}
      {meal.strYoutube && (
        <a
          href={meal.strYoutube}
          target="_blank"
          rel="noreferrer"
          className="text-blue-600 mt-6 block font-semibold text-center"
        >
          ▶ Watch Cooking Video
        </a>
      )}
    </div>
  );
}
