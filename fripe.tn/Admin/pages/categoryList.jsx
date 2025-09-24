"use client";

import { useState, useEffect } from "react";
import {
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
  useFetchCategoriesQuery,
} from "../../src/api/categoryApiSlice";
import { useAuthStore } from "../../src/store/authStore";
import { toast } from "react-toastify";
import CategoryForm from "../../src/components/CategoryForm";
import Modal from "../../src/components/Modal";
import { Plus, Edit3, FolderOpen } from "lucide-react";

const CategoryList = () => {
  const { isAuthenticated, user } = useAuthStore();
  const { data: categories, isLoading } = useFetchCategoriesQuery();
  const [name, setName] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [updatingName, setUpdatingName] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [createCategory, { isLoading: isCreating }] =
    useCreateCategoryMutation();
  const [updateCategory, { isLoading: isUpdating }] =
    useUpdateCategoryMutation();
  const [deleteCategory, { isLoading: isDeleting }] =
    useDeleteCategoryMutation();

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "admin") {
      toast.error("Unauthorized access");
      // Redirect or handle unauthorized access
    }
  }, [isAuthenticated, user]);

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    if (!name) {
      toast.error("Category name is required");
      return;
    }
    try {
      const result = await createCategory({ name }).unwrap();
      if (result.error) {
        toast.error(result.error);
      } else {
        setName("");
        toast.success(`${result.name} is created.`);
      }
    } catch (error) {
      console.error(error);
      if (error.status === 401) {
        toast.error("Session expired. Please login again.");
        // Handle logout
      } else {
        toast.error("Creating category failed, try again.");
      }
    }
  };

  const handleUpdateCategory = async (e) => {
    e.preventDefault();
    if (!updatingName) {
      toast.error("Category name is required");
      return;
    }
    try {
      console.log(
        "Attempting to update category:",
        selectedCategory._id,
        "with name:",
        updatingName
      );
      const result = await updateCategory({
        categoryId: selectedCategory._id,
        updatedCategory: {
          name: updatingName,
        },
      }).unwrap();
      console.log("Update result:", result);
      if (result.error) {
        toast.error(result.error);
      } else {
        toast.success(`${result.name} is updated`);
        setSelectedCategory(null);
        setUpdatingName("");
        setModalVisible(false);
      }
    } catch (error) {
      console.error("Update category error:", error);
      console.log("Error status:", error.status);
      console.log("Error data:", error.data);
      toast.error(error.data?.error || "Category update failed. Try again.");
    }
  };

  const handleDeleteCategory = async () => {
    try {
      console.log("Attempting to delete category:", selectedCategory._id);
      const result = await deleteCategory(selectedCategory._id).unwrap();
      console.log("Delete result:", result);
      if (result.error) {
        toast.error(result.error);
      } else {
        toast.success(`${result.name} is deleted.`);
        setSelectedCategory(null);
        setModalVisible(false);
      }
    } catch (error) {
      console.error("Delete category error:", error);
      console.log("Error status:", error.status);
      console.log("Error data:", error.data);
      toast.error(error.data?.error || "Category deletion failed. Try again.");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading categories...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-pink-100 rounded-lg">
                <FolderOpen className="h-6 w-6 text-pink-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Category Management
                </h1>
                <p className="text-gray-600">
                  Create and manage your product categories
                </p>
              </div>
            </div>
            <div className="text-sm text-gray-500">
              {categories?.length || 0} categories
            </div>
          </div>

          {/* Create Category Form */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Plus className="h-5 w-5 mr-2 text-pink-600" />
              Add New Category
            </h2>
            <CategoryForm
              value={name}
              setValue={setName}
              handleSubmit={handleCreateCategory}
              isLoading={isCreating}
            />
          </div>
        </div>

        {/* Categories Grid */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">
            Existing Categories
          </h2>

          {categories && categories.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {categories.map((category) => (
                <div
                  key={category._id}
                  className="group relative bg-white border-2 border-gray-200 rounded-lg p-4 hover:border-pink-300 hover:shadow-md transition-all duration-200 cursor-pointer"
                  onClick={() => {
                    setModalVisible(true);
                    setSelectedCategory(category);
                    setUpdatingName(category.name);
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-gray-900 truncate">
                        {category.name}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1">
                        Click to edit
                      </p>
                    </div>
                    <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Edit3 className="h-4 w-4 text-gray-400" />
                    </div>
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-pink-50 rounded-lg opacity-0 group-hover:opacity-50 transition-opacity pointer-events-none"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <FolderOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No categories yet
              </h3>
              <p className="text-gray-600">
                Create your first category to get started.
              </p>
            </div>
          )}
        </div>

        {/* Update/Delete Modal */}
        <Modal isOpen={modalVisible} onClose={() => setModalVisible(false)}>
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">
                Edit Category
              </h2>
              <button
                onClick={() => setModalVisible(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <CategoryForm
              value={updatingName}
              setValue={(value) => setUpdatingName(value)}
              handleSubmit={handleUpdateCategory}
              buttonText="Update Category"
              handleDelete={handleDeleteCategory}
              isLoading={isDeleting}
              showDelete={true}
            />
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default CategoryList;
