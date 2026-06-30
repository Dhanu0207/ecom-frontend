import { FaSearch } from "react-icons/fa";

const CategorySearch = ({ search, setSearch }) => {
  return (
    <div
      className="
      rounded-2xl
      bg-white/10
      backdrop-blur-xl
      border
      border-white/20
      p-4
      flex
      items-center
      gap-4
    "
    >
<FaSearch className="text-indigo-300 text-xl" />
      <input
        type="text"
        placeholder="Search Categories..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
   className="
            flex-1
            bg-transparent
            outline-none
            text-white
            placeholder-gray-400
            text-lg
            "
      />
    </div>
  );
};

export default CategorySearch;