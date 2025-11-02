import axios from "axios";
import { useEffect, useState } from "react";
import ProductItem from "../../components/ProductsItem/ProductsItem";

export default function Products() {
  const [page, setPage] = useState(0);
  const [products, setProducts] = useState([]);

  const [isLoading, setIsLoading] = useState(false);

  const [totalPage, setTotalPage] = useState(0);

  let [limit, setLimit] = useState(10);

  async function getProducts() {
    setIsLoading(true);

    let res = await axios.get(
      `https://dummyjson.com/products?skip=${page * limit}&limit=${limit}`
    );

    setIsLoading(false);

    console.log(res);

    setProducts(res.data.products);
    setTotalPage(res.data.total);
  }

  useEffect(() => {
    getProducts();
  }, [page]);

  return (
    <>
      <div className="container">
        <h1 className="text-[30px] font-semibold text-center mb-[30px] text-[#1e2a78]">
          Products
        </h1>

        {isLoading ? (
          <p className="text-center text-[20px] text-red-500">Loading...</p>
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 max-w-7xl mx-auto">
            {products.map((el) => (
              <ProductItem key={el.id} {...el} />
            ))}
          </ul>
        )}

        <div className="flex items-center gap-10 justify-center mt-5">
          <select onChange={(evt) => setLimit(Number(evt.target.value))}>
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="30">30</option>
          </select>
          <button
            className={`cursor-pointer ${page === 0 ? "opacity-40" : ""} `}
            disabled={page === 0}
            onClick={() => setPage(page - 1)}
          >
            prev
          </button>
          {page + 1}/{Math.ceil(totalPage / limit)}
          <button
            className={`cursor-pointer ${
              page + 1 === Math.ceil(totalPage / limit) ? "opacity-40" : ""
            } `}
            disabled={page + 1 === Math.ceil(totalPage / limit)}
            onClick={() => setPage(page + 1)}
          >
            next
          </button>
        </div>
      </div>
    </>
  );
}
