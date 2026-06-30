import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaPlus } from "react-icons/fa";

import { fetchProducts } from "../../../store/reducers/actions";

import Loader from "../../shared/Loader";
import ProductTable from "./ProductTable";
import ProductModal from "./ProductModal";
import ProductSearch from "./ProductSearch";
import { deleteProduct } from "../../../store/reducers/adminProductActions";
import Swal from "sweetalert2";

const ProductList = () => {
  const dispatch = useDispatch();

  const [openModal, setOpenModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const { products, pagination } = useSelector(
    (state) => state.products
  );

  const { isLoading, errorMessage } = useSelector(
    (state) => state.errors
  );
  

const handleDelete = async (productId) => {

    const result = await Swal.fire({
        title: "Delete Product?",
        text: "This action cannot be undone.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#6366f1",
        cancelButtonColor: "#ef4444",
        confirmButtonText: "Yes, Delete",
        cancelButtonText: "Cancel",
        background: "#1e293b",
        color: "#ffffff",
    });

    if (result.isConfirmed) {
        dispatch(deleteProduct(productId));
    }
};

  useEffect(() => {
    dispatch(
      fetchProducts(
        "pageNumber=0&pageSize=10&sortBy=productId&sortOrder=asc"
      )
    );
  }, [dispatch]);

  const handleAddProduct = () => {
    setSelectedProduct(null);
    setOpenModal(true);
  };

  const handleEditProduct = (product) => {
    setSelectedProduct(product);
    setOpenModal(true);
  };

  return (
    <div className="min-h-screen p-8">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">

        <div>
          <h1 className="text-4xl font-bold text-white">
            Products
          </h1>

          <p className="text-gray-300 mt-2">
            Manage all products
          </p>
        </div>

        <button
          onClick={handleAddProduct}
          className="flex items-center gap-2 px-6 py-3 rounded-xl
          bg-indigo-600 hover:bg-indigo-700
          text-white font-semibold transition"
        >
          <FaPlus />

          Add Product
        </button>

      </div>

      {/* Search */}
      <ProductSearch />

      {/* Product Table */}

      <div className="mt-8">

        {isLoading ? (
          <Loader />
        ) : errorMessage ? (
          <div className="text-center text-red-500 text-lg">
            {errorMessage}
          </div>
        ) : (
       <ProductTable
            products={products}
            pagination={pagination}
            onEdit={handleEditProduct}
            onDelete={handleDelete}
        />
        )}

      </div>

      {/* Add/Edit Modal */}

      <ProductModal
        open={openModal}
        setOpen={setOpenModal}
        product={selectedProduct}
      />

    </div>
  );
};

export default ProductList;