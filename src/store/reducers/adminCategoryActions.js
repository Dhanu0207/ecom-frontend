// import api from "../../api";
import toast from "react-hot-toast";
import { fetchCategories } from "./actions";

export const addCategory = (category) => async (dispatch) => {
  try {
    await api.post("/public/categories", category);

    toast.success("Category Added Successfully");

    dispatch(fetchCategories());

  } catch (error) {

    toast.error(
      error?.response?.data?.message || "Unable to add category"
    );

  }
};

export const updateCategory = (id, category) => async (dispatch) => {
  try {
    await api.put(`/public/categories/${id}`, category);

    toast.success("Category Updated Successfully");

    dispatch(fetchCategories());

  } catch (error) {

    toast.error(
      error?.response?.data?.message || "Unable to update category"
    );

  }
};

export const deleteCategory = (id) => async (dispatch) => {
  try {
    await api.delete(`/admin/categories/${id}`);

    toast.success("Category Deleted Successfully");

    dispatch(fetchCategories());

  } catch (error) {

    toast.error(
      error?.response?.data?.message || "Unable to delete category"
    );

  }
};