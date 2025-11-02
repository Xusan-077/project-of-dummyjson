import { useNavigate } from "react-router-dom";

export default function RecipeItem({
  id,
  image,
  name,
  instructions,
  cuisine,
  mealType,
  rating,
}) {
  const navigate = useNavigate();

  function handleNavigate(Id) {
    navigate(`/recipes/${Id}`);
  }

  return (
    <li
      onClick={() => handleNavigate(id)}
      className="bg-white border cursor-pointer border-gray-200 rounded-2xl overflow-hidden shadow-sm duration-300 flex flex-col hover:shadow-md hover:-translate-y-1 transition-transform"
    >
      <div className="relative w-full h-56 overflow-hidden">
        <img src={image} alt={name} className="w-full h-full object-cover" />

        <span className="absolute top-3 right-3 bg-gray-900/70 text-white text-[11px] px-2 py-0.5 rounded-md uppercase tracking-wide">
          {cuisine || "Recipe"}
        </span>
      </div>

      <div className="flex flex-col p-4">
        <h3 className="text-base font-semibold text-gray-900 mb-1 line-clamp-1">
          {name}
        </h3>
        <p className="text-gray-500 text-sm mb-3 line-clamp-2">
          {instructions?.[0] || "Delicious homemade recipe."}
        </p>

        <div className="flex justify-between items-center mt-auto">
          <span className="text-sm font-semibold text-sky-600">
            {mealType?.[0] || "Meal"}
          </span>
          <span className="text-yellow-500 text-sm font-semibold flex items-center gap-1">
            ⭐ {rating}
          </span>
        </div>
      </div>
    </li>
  );
}
