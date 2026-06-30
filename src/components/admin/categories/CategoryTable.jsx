import { FaEdit, FaTrash } from "react-icons/fa";

const CategoryTable = ({
  categories,
  pagination,
  onEdit,
  onDelete,
}) => {
  return (
    <div
      className="
      mt-8
      rounded-3xl
      overflow-hidden
      border
      border-white/20
      bg-white/10
      backdrop-blur-xl
      shadow-2xl
    "
    >
      <div className="overflow-x-auto">

        <table className="w-full text-left text-white">

          <thead className="bg-white/10">

            <tr>

              <th className="px-6 py-5">
                ID
              </th>

              <th className="px-6 py-5">
                Category Name
              </th>

              <th className="px-6 py-5 text-center">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {categories?.length > 0 ? (

              categories.map((category) => (

                <tr
                  key={category.categoryId}
                  className="
                  border-t
                  border-white/10
                 hover:bg-indigo-500/15
                  hover:shadow-lg
                  hover:shadow-indigo-500/20
                  hover:scale-[1.01]
                  transition-all
                  duration-300
                "
                >

                  <td className="px-6 py-4">

                    {category.categoryId}

                  </td>

                  <td className="px-6 py-4">

                    <span
                      className="
                      px-4
                      py-2
                      rounded-full
                     bg-gradient-to-r
                    from-blue-500/20
                    to-cyan-500/20
                    text-cyan-300
                    border
                    border-cyan-400/20
                    "
                    >

                      {category.categoryName}

                    </span>

                  </td>

                  <td className="px-6 py-4">

                    <div className="flex justify-center gap-4">

                      <button
                        onClick={() => onEdit(category)}
                        className="
                        h-10
                        w-10
                        rounded-xl
                        bg-blue-500
                        hover:bg-blue-600
                        flex
                        items-center
                        justify-center
                      "
                      >

                        <FaEdit />

                      </button>

                      <button
                        onClick={() => onDelete(category.categoryId)}
                        className="
                        h-10
                        w-10
                        rounded-xl
                        bg-red-500
                        hover:bg-red-600
                        flex
                        items-center
                        justify-center
                      "
                      >

                        <FaTrash />

                      </button>

                    </div>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan="3"
                  className="
                  py-12
                  text-center
                  text-gray-300
                "
                >

                  No Categories Found

                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

      <div
        className="
        px-6
        py-4
        border-t
        border-white/10
        text-gray-300
      "
      >

        Showing

        <span className="text-white font-bold ml-2">

          {categories?.length || 0}

        </span>

        <span className="ml-2">

          of {pagination?.totalElements || 0} Categories

        </span>

      </div>

    </div>
  );
};

export default CategoryTable;