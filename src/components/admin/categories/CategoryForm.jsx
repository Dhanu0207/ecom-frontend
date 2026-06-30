import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";

import {
    addCategory,
    updateCategory,
} from "../../../store/reducers/adminCategoryActions";

const CategoryForm = ({
    category,
    setOpen,
}) => {

    const dispatch = useDispatch();

    const [categoryName, setCategoryName] = useState("");

    useEffect(() => {

        if (category) {
            setCategoryName(category.categoryName);
        } else {
            setCategoryName("");
        }

    }, [category]);

    const handleSubmit = (e) => {

        e.preventDefault();

        if (!categoryName.trim()) {

            toast.error("Category name is required");

            return;

        }

        const data = {
            categoryName,
        };

        if (category) {

            dispatch(
                updateCategory(
                    category.categoryId,
                    data
                )
            );

        } else {

            dispatch(
                addCategory(data)
            );

        }

        setOpen(false);

    };

    return (

        <form onSubmit={handleSubmit}>

            <h2 className="text-3xl font-bold text-white mb-8">

                {category ? "Edit Category" : "Add Category"}

            </h2>

            <div>

                <label className="block text-gray-300 mb-2">

                    Category Name

                </label>

                <input
                    type="text"
                    value={categoryName}
                    onChange={(e) =>
                        setCategoryName(e.target.value)
                    }
                    placeholder="Enter Category Name"
                    className="
                    w-full
                    rounded-xl
                    bg-white/10
                    border
                    border-white/20
                    p-4
                    text-white
                    placeholder-gray-400
                    outline-none
                    focus:border-indigo-500
                    mb-8
                "
                />

            </div>

            <div className="flex justify-end gap-4">

                <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="
                    px-6
                    py-3
                    rounded-xl
                    bg-gray-700
                    hover:bg-gray-600
                    text-white
                "
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    className="
                    px-6
                    py-3
                    rounded-xl
                    bg-indigo-600
                    hover:bg-indigo-700
                    text-white
                    font-semibold
                "
                >
                    {category ? "Update Category" : "Save Category"}
                </button>

            </div>

        </form>

    );

};

export default CategoryForm;