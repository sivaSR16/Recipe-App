import { useState, useEffect } from "react";
import axios from "axios";
import RecipeCard from "../components/RecipeCard";
import SearchBar from "../components/SearchBar";

export default function Home() {
  const [recipes, setRecipes] = useState([]);
  const [query, setQuery] = useState("chicken"); // default search
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchRecipes();
  }, [query]);

  async function fetchRecipes() {
    try {
      setLoading(true);
      const res = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
      );
      setRecipes(res.data.meals || []);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching recipes", err);
      setLoading(false);
    }
  }

  return (
    <div className="p-6">
      <SearchBar setQuery={setQuery} />

      {loading && <p className="mt-6 text-gray-500">Loading recipes...</p>}

      {!loading && recipes.length === 0 && (
        <p className="mt-6 text-red-500">No recipes found. Try another search.</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
        {recipes.map((meal) => (
          <RecipeCard key={meal.idMeal} meal={meal} />
        ))}
      </div>
    </div>
  );
}
