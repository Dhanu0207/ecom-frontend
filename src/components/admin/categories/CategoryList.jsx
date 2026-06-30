import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaPlus } from "react-icons/fa";
import { deleteCategory } from "../../../store/reducers/adminCategoryActions";
import Loader from "../../shared/Loader";

import CategoryTable from "./CategoryTable";
import CategoryModal from "./CategoryModal";
import CategorySearch from "./CategorySearch";

import { fetchCategories } from "../../../store/reducers/actions";

const CategoryList = () => {

    const dispatch = useDispatch();

    const [openModal, setOpenModal] = useState(false);
    const [search, setSearch] = useState("");

    const [selectedCategory, setSelectedCategory] = useState(null);

    const { categories, pagination } = useSelector(
        state => state.products
    );

    const { isLoading, errorMessage } = useSelector(
        state => state.errors
    );

    useEffect(() => {

        dispatch(fetchCategories());

    }, [dispatch]);

const filteredCategories = categories?.filter((category) =>
    category.categoryName
        ?.toLowerCase()
        .includes(search.toLowerCase())
);

    const handleAdd = () => {

        setSelectedCategory(null);

        setOpenModal(true);

    };

    const handleEdit = (category) => {

        setSelectedCategory(category);

        setOpenModal(true);

    };
    const handleDelete = (categoryId) => {
    dispatch(deleteCategory(categoryId));
};

    return (

        <div className="min-h-screen p-8">

            <div className="flex justify-between items-center">

                <div>

                    <h1 className="text-4xl text-white font-bold">

                        Categories

                    </h1>

                    <p className="text-gray-400 mt-2">

                        Manage all product categories

                    </p>

                </div>

                <button
                    onClick={handleAdd}
                    className="flex items-center gap-3 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white"
                >

                    <FaPlus />

                    Add Category

                </button>

            </div>

            <div className="mt-8">

            <CategorySearch
                search={search}
                setSearch={setSearch}
            />
            </div>

            <div className="mt-8">

                {isLoading ? (

                    <Loader />

                ) : errorMessage ? (

                   <div className="text-center py-10">
                        <p className="text-red-400 text-lg font-medium">
                            {errorMessage}
                        </p>
                    </div>

                ) : (

                  <CategoryTable
    categories={filteredCategories}
                pagination={pagination}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

                )}

            </div>

            <CategoryModal
                open={openModal}
                setOpen={setOpenModal}
                category={selectedCategory}
            />

        </div>

    );

};

export default CategoryList;    