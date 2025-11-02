import axios from "axios";
import { useEffect, useState } from "react";
import RecipeItem from "../../components/RecipeItem/RecipeItem";
import { useNavigate } from "react-router-dom";

export default function Recipes() {
  const [recipes, setRecipes] = useState([]);

  async function getRecipes() {
    const res = await axios.get("https://dummyjson.com/recipes");
    setRecipes(res.data.recipes);
  }

  useEffect(() => {
    getRecipes();
  }, []);

  return (
    <section>
      <div className="container">
        <div className="">
          <h1 className="text-[30px] font-semibold text-center mb-[30px] text-[#1e2a78]">
            Recipes
          </h1>

          <ul className="grid grid-cols-4 gap-[30px]">
            {recipes.map((el) => (
              <RecipeItem key={el.id} {...el} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
