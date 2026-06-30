import { useEffect, useState } from "react";
import { FaSearch, FaUndo } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories, fetchProducts } from "../../../store/reducers/actions";

const ProductSearch = () => {
  const dispatch = useDispatch();

  const { categories } = useSelector((state) => state.products);

  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleSearch = () => {
    let query = `pageNumber=0&pageSize=10`;

    if (keyword.trim() !== "") {
      query += `&keyword=${keyword}`;
    }

    if (category !== "") {
      query += `&category=${category}`;
    }

    dispatch(fetchProducts(query));
  };

  const handleReset = () => {
    setKeyword("");
    setCategory("");

    dispatch(
      fetchProducts(
        "pageNumber=0&pageSize=10&sortBy=productId&sortOrder=asc"
      )
    );
  };

  return (
    <div
      className="
      bg-white/10
      backdrop-blur-xl
      border
      border-white/20
      rounded-3xl
      p-6
      shadow-xl
    "
    >
      <div className="grid lg:grid-cols-4 gap-5">
        {/* Search */}

        <input
          type="text"
          placeholder="Search Product..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="
          rounded-xl
          px-4
          py-3
          bg-white/10
          border
          border-white/20
          text-white
          outline-none
        "
        />

        {/* Category */}

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="
          rounded-xl
          px-4
          py-3
          bg-white/10
          border
          border-white/20
          text-white
        "
        >
          <option value="">All Categories</option>

          {categories?.map((cat) => (
            <option
              key={cat.categoryId}
              value={cat.categoryName}
              className="text-black"
            >
              {cat.categoryName}
            </option>
          ))}
        </select>

        {/* Search Button */}

        <button
          onClick={handleSearch}
          className="
          bg-indigo-600
          hover:bg-indigo-700
          rounded-xl
          text-white
          flex
          justify-center
          items-center
          gap-3
        "
        >
          <FaSearch />

          Search
        </button>

        {/* Reset */}

        <button
          onClick={handleReset}
          className="
          bg-red-500
          hover:bg-red-600
          rounded-xl
          text-white
          flex
          justify-center
          items-center
          gap-3
        "
        >
          <FaUndo />

          Reset
        </button>
      </div>
    </div>
  );
};

export default ProductSearch;