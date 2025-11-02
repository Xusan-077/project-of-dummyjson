import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home/Home";
import Products from "./pages/Products/Products";
import Recipes from "./pages/Recipes/Recipes";
import Layout from "./pages/Layout/Layout";
import ProductDetail from "./components/ProductDetail/ProductDetail";
import RecipeDetail from "./components/RecipeDetail/RecipeDetail";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="products" element={<Products />} />
        <Route path="products/:newId" element={<ProductDetail />} />
        <Route path="recipes" element={<Recipes />} />
        <Route path="recipes/:recipesId" element={<RecipeDetail />} />
      </Route>
    </Routes>
  );
}
