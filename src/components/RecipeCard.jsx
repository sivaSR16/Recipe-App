// src/components/RecipeCard.jsx
import { Link } from "react-router-dom";

export default function RecipeCard({ meal }) {
  return (
    <Link to={`/recipe/${meal.idMeal}`}>
      <div className="bg-white rounded-xl shadow-lg p-4 hover:scale-105 transition cursor-pointer">
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="rounded-lg w-full aspect-video object-cover"
        />
        <h3 className="mt-3 font-bold text-lg">{meal.strMeal}</h3>
        <p className="text-sm text-gray-600">{meal.strCategory}</p>
      </div>
    </Link>
  );
}
