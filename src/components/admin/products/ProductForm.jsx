import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    addProduct,
    updateProduct,
} from "../../../store/reducers/adminProductActions";
import toast from "react-hot-toast";

const ProductForm = ({ product, setOpen }) => {
  const dispatch = useDispatch();

  const { categories } = useSelector((state) => state.products);

  const [formData, setFormData] = useState({
    productName: "",
    description: "",
    quantity: "",
    price: "",
    discount: "",
    specialPrice: "",
  });

  const [categoryId, setCategoryId] = useState("");

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(
  product?.images || null
);


  useEffect(() => {
    if (product) {
      setFormData({
        productName: product.productName,
        description: product.description,
        quantity: product.quantity,
        price: product.price,
        discount: product.discount,
        specialPrice: product.specialPrice,
      });
    }
  }, [product]);

  const onChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

const onSubmit = (e) => {
    e.preventDefault();
  if (!formData.productName.trim()) {
    return toast.error("Product name is required");
}

if (!formData.description.trim()) {
    return toast.error("Description is required");
}

if (Number(formData.price) <= 0) {
    return toast.error("Price must be greater than 0");
}

if (Number(formData.quantity) < 0) {
    return toast.error("Quantity cannot be negative");
}

if (Number(formData.discount) < 0 || Number(formData.discount) > 100) {
    return toast.error("Discount must be between 0 and 100");
}

if (!categoryId && !product) {
    return toast.error("Please select a category");
}
    if (product) {
        dispatch(
            updateProduct(
                product.productId,
                formData,
                image,
                setOpen
            )
        );
    } else {
        dispatch(
            addProduct(
                categoryId,
                formData,
                image,
                setOpen
            )
        );
    }
};
  return (
    <form
      onSubmit={onSubmit}
      className="grid grid-cols-2 gap-6"
    >
      <input
        name="productName"
        placeholder="Product Name"
        value={formData.productName}
        onChange={onChange}
        className="p-3 rounded-xl bg-white/10 border border-white/20 text-white"
      />

      <input
        name="price"
        placeholder="Price"
        value={formData.price}
        onChange={onChange}
        className="p-3 rounded-xl bg-white/10 border border-white/20 text-white"
      />

      <input
        name="discount"
        placeholder="Discount"
        value={formData.discount}
        onChange={onChange}
        className="p-3 rounded-xl bg-white/10 border border-white/20 text-white"
      />

      <input
        name="quantity"
        placeholder="Quantity"
        value={formData.quantity}
        onChange={onChange}
        className="p-3 rounded-xl bg-white/10 border border-white/20 text-white"
      />

      <input
        name="specialPrice"
        placeholder="Special Price"
        value={formData.specialPrice}
        onChange={onChange}
        className="p-3 rounded-xl bg-white/10 border border-white/20 text-white"
      />

      <select
        value={categoryId}
        onChange={(e) => setCategoryId(e.target.value)}
        className="p-3 rounded-xl bg-white/10 border border-white/20 text-white"
      >
        <option value="">Select Category</option>

        {categories?.map((cat) => (
          <option
            key={cat.categoryId}
            value={cat.categoryId}
            className="text-black"
          >
            {cat.categoryName}
          </option>
        ))}
      </select>

      <textarea
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={onChange}
        className="col-span-2 p-3 rounded-xl bg-white/10 border border-white/20 text-white h-32"
      />

     <div className="col-span-2">

  <label className="text-white font-semibold">
    Product Image
  </label>

  <input
    type="file"
    accept="image/*"
    onChange={(e) => {
      const file = e.target.files[0];

      if (!file) return;

      setImage(file);

      setPreview(URL.createObjectURL(file));
    }}
    className="mt-2 block w-full text-white"
  />

  {preview && (
    <img
      src={preview}
      alt="Preview"
      className="
        mt-5
        h-40
        w-40
        object-cover
        rounded-2xl
        border
        border-white/20
      "
    />
  )}

</div>

      <div className="col-span-2 flex justify-end gap-4 mt-4">

        <button
          type="button"
          onClick={() => setOpen(false)}
          className="px-6 py-3 rounded-xl bg-gray-500 text-white"
        >
          Cancel    
        </button>

        <button
          type="submit"
          className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white"
        >
          {product ? "Update Product" : "Save Product"}
        </button>

      </div>
    </form>
  );
};

export default ProductForm;