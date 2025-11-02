import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function RecipeDetail() {
  const { recipesId } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getRecipe() {
      try {
        const res = await axios.get(
          `https://dummyjson.com/recipes/${recipesId}`
        );
        setRecipe(res.data);
      } catch (error) {
        console.error("Error fetching recipe:", error);
      } finally {
        setLoading(false);
      }
    }
    getRecipe();
  }, [recipesId]);

  if (loading)
    return <div className="p-6 text-gray-500">Loading recipe...</div>;
  if (!recipe) return <div className="p-6 text-red-500">Recipe not found!</div>;

  return (
    <section className="min-h-[76vh]">
      <div className="flex items-center">
        <div className="container">
          <div className="m-[50px] flex gap-[30px] mx-auto bg-white rounded-2xl shadow-md p-6">
            <img
              src={recipe.image}
              alt={recipe.name}
              className="w-full h-[500px] object-cover rounded-xl mb-6"
            />
            <div className="">
              <h1 className="text-3xl font-bold mb-2">{recipe.name}</h1>
              <p className="text-gray-600 mb-4">{recipe.description}</p>

              <div className="">
                <h2 className="text-xl font-semibold mb-2">Ingredients</h2>
                <ul className="list-disc list-inside mb-4 text-gray-700">
                  {recipe.ingredients?.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>

                <h2 className="text-xl font-semibold mb-2">Instructions</h2>
                <p className="text-gray-700 whitespace-pre-line">
                  {recipe.instructions}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
