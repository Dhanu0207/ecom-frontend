import {
  FaEdit,
  FaTrash,
  FaImage,
} from "react-icons/fa";

const ProductTable = ({
    products,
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

              <th className="px-6 py-5">Image</th>

              <th className="px-6 py-5">Product</th>

              <th className="px-6 py-5">Category</th>

              <th className="px-6 py-5">Price</th>

              <th className="px-6 py-5">Discount</th>

              <th className="px-6 py-5">Final Price</th>

              <th className="px-6 py-5">Stock</th>

              <th className="px-6 py-5">Status</th>

              <th className="px-6 py-5 text-center">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {products?.length > 0 ? (
              products.map((product) => (
                <tr
                  key={product.productId}
                  className="
                  border-t
                  border-white/10
                  hover:bg-white/10
                  transition-all
                "
                >
                  {/* Image */}

                  <td className="px-6 py-4">

                    {product.images ? (
                      <img
                        src={product.images}
                        alt={product.productName}
                        className="
                        h-16
                        w-16
                        rounded-xl
                        object-cover
                        border
                        border-white/20
                      "
                      />
                    ) : (
                      <FaImage className="text-3xl text-gray-400" />
                    )}

                  </td>

                  {/* Name */}

                  <td className="px-6 py-4">

                    <h3 className="font-semibold">

                      {product.productName}

                    </h3>

                    <p className="text-sm text-gray-300">

                      {product.description?.substring(0, 40)}...

                    </p>

                  </td>
                  <td className="px-6 py-4">

                    <span
                        className="
                        px-3
                        py-1
                        rounded-full
                        bg-blue-500/20
                        text-blue-300
                        text-sm
                    "
                    >
                        {product.categoryName}
                    </span>

                </td>

                  {/* Price */}

                  <td className="px-6 py-4">

                    ₹ {product.price}

                  </td>

                  {/* Discount */}

                  <td className="px-6 py-4">

                    {product.discount}%

                  </td>

                  {/* Special Price */}

                  <td className="px-6 py-4 text-green-400 font-bold">

                    ₹ {product.specialPrice}

                  </td>

                  {/* Stock */}

                  <td className="px-6 py-4">

                    {product.quantity}

                  </td>

                  {/* Status */}

                <td className="px-6 py-4">

                {product.quantity > 10 ? (

                    <span
                    className="
                    px-3
                    py-1
                    rounded-full
                    bg-green-500/20
                    text-green-300
                    text-sm
                    "
                    >
                    In Stock
                    </span>

                ) : product.quantity > 0 ? (

                    <span
                    className="
                    px-3
                    py-1
                    rounded-full
                    bg-yellow-500/20
                    text-yellow-300
                    text-sm
                    "
                    >
                    Low Stock
                    </span>

                ) : (

                    <span
                    className="
                    px-3
                    py-1
                    rounded-full
                    bg-red-500/20
                    text-red-300
                    text-sm
                    "
                    >
                    Out Of Stock
                    </span>

                )}

                </td>
                  {/* Actions */}

                  <td className="px-6 py-4">

                    <div className="flex justify-center gap-4">

                      <button
                        onClick={() => onEdit(product)}
                        className="
                        h-10
                        w-10
                        rounded-xl
                        bg-blue-500
                        hover:bg-blue-600
                        flex
                        justify-center
                        items-center
                      "
                      >
                        <FaEdit />
                      </button>

                   <button
                    onClick={() => onDelete(product.productId)}
                    className="
                        h-10
                        w-10
                        rounded-xl
                        bg-red-500
                        hover:bg-red-600
                        flex
                        justify-center
                        items-center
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
                  colSpan="9"
                  className="
                  py-12
                  text-center
                  text-gray-300
                "
                >
                  No Products Found
                </td>

              </tr>
            )}

          </tbody>

        </table>

      </div>

      {/* Footer */}

      <div
        className="
        border-t
        border-white/10
        hover:bg-indigo-500/10
        hover:scale-[1.01]
        transition-all
        duration-300
        "
      >
       Showing 

        <span className="text-white font-bold ml-2">
        {products?.length || 0}
        </span>

        <span className="ml-2">
        of {pagination?.totalElements || 0} Products
        </span>
      </div>

    </div>
  );
};

export default ProductTable;