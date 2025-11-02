import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50 p-[20px_0]">
      <div className="container">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-sky-600">Logo</h1>

          <ul className="flex items-center gap-8">
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `transition-colors duration-300 font-medium ${
                    isActive
                      ? "text-sky-600 border-b-2 border-sky-600 pb-1"
                      : "text-gray-700 hover:text-sky-600"
                  }`
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/products"
                className={({ isActive }) =>
                  `transition-colors duration-300 font-medium ${
                    isActive
                      ? "text-sky-600 border-b-2 border-sky-600 pb-1"
                      : "text-gray-700 hover:text-sky-600"
                  }`
                }
              >
                Products
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/recipes"
                className={({ isActive }) =>
                  `transition-colors duration-300 font-medium ${
                    isActive
                      ? "text-sky-600 border-b-2 border-sky-600 pb-1"
                      : "text-gray-700 hover:text-sky-600"
                  }`
                }
              >
                Recipes
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
