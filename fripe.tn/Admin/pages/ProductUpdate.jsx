import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  useUpdateProductMutation,
  useDeleteProductMutation,
  useGetProductByIdQuery,
  useUploadProductImageMutation,
} from "../../src/api/productApiSice";
const backendBaseUrl = "http://localhost:3000"; // or the actual domain in production

import { useFetchCategoriesQuery } from "../../src/api/categoryApiSlice";
import { toast } from "react-toastify";
import {
  Upload,
  Package,
  DollarSign,
  Hash,
  Building,
  FileText,
  Warehouse,
  Tag,
  ArrowLeft,
} from "lucide-react";
const ProductUpdate = () => {
  const params = useParams();
  const navigate = useNavigate();

  // Récupération du produit
  const { data: productData } = useGetProductByIdQuery(params._id);

  // États du formulaire
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(productData?.price || "");
  const [quantity, setQuantity] = useState("");
  const [category, setCategory] = useState("");
  const [brand, setBrand] = useState("");
  const [stock, setStock] = useState("");

  // Récupération des catégories
  const { data: categories = [] } = useFetchCategoriesQuery();

  // Mutations
  const [uploadProductImage] = useUploadProductImageMutation();
  const [updateProduct] = useUpdateProductMutation();
  const [deleteProduct] = useDeleteProductMutation();

  // Remplir le formulaire avec les données du produit
  useEffect(() => {
    if (productData && productData._id) {
      setName(productData.name);
      setDescription(productData.description);
      setPrice(productData.price);
      setCategory(productData.category); // attention à la structure
      setQuantity(productData.quantity);
      setBrand(productData.brand);
      setImage(productData.image);
      setStock(productData.countInStock);
    }
  }, [productData]);

  const uploadFileHandler = async (e) => {
    const formData = new FormData();
    formData.apppend("image", e.target.file[0]);
    try {
      const res = await uploadProductImage(formData).unwrap();
      toast.success("item added successfully");
      setImage(res.image);
    } catch (error) {
      toast.error("Item added successful");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("image", image);
      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("quantity", quantity);
      formData.append("brand", brand);
      formData.append("countInStock", stock);
      console.log("form data", formData);

      const data = await updateProduct({ productId: params._id, formData });

      if (data.erreur) {
        toast.error(data.error);
      } else {
        toast.success(`Product successufuly updated`);
        navigate("/admin/all");
      }
    } catch (error) {
      console.error(error);
      toast.error("product update failed.Try again");
    }
  };

  const handleDelete = async () => {
    try {
      let answer = window.confirm("Are you sure want to delete this product");

      if (!answer) return;
      const { data } = await deleteProduct(params._id);
      toast.success(`${data.name} is deleted`);
      navigate("/admin/all");
    } catch {
      console.log(error);
      toast.error("Delete faiied.Try again");
    }
  };

  return (
    <div className="min-h-screen  bg-gradient-to-br from-gray-50 to-gray-100">
      {/* <AdminSidebar /> */}
      {/* <AdminMenu /> */}
      {/* Main Content with proper margin for fixed sidebar */}
      <div className="ml-64 transition-all duration-300">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-blue-100 p-3 rounded-xl">
                  {/* <Package className="h-8 w-8 text-blue-600" /> */}
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">
                    Create New Product
                  </h1>
                  <p className="text-gray-600 mt-1">
                    Add a new product to your inventory with detailed
                    information and images
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Main Form */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <form
              onSubmit={handleSubmit}
              className="divide-y divide-gray-200"
              encType="mutipart/form-data"
            >
              {/* Image Upload Section */}
              <div className="p-8">
                <div className="flex items-center space-x-3 mb-6">
                  {/* <Upload className="h-6 w-6 text-gray-400" /> */}
                  <h2 className="text-xl font-semibold text-gray-900">
                    Product Image
                  </h2>
                </div>

                <div className="space-y-6">
                  {image && (
                    <div className="flex justify-center">
                      <div className="relative h-2">
                        <img
                          src={`${backendBaseUrl}${image}`} // Changed from product.image to imageUrl
                          alt="Preview" // Changed from product.name to generic "Preview"
                          className="max-h-6 w-auto h-3 rounded-xl shadow-md object-cover hover:opacity-90 transition-all duration-200"
                          style={{ height: "300px" }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-center w-full">
                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-xl cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors duration-200">
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <Upload className="w-8 h-8 mb-4 text-gray-500" />
                        <p className="mb-2 text-sm text-gray-500">
                          <span className="font-semibold">Click to upload</span>{" "}
                          or drag and drop
                        </p>
                        <p className="text-xs text-gray-500">
                          PNG, JPG, GIF up to 10MB
                        </p>
                      </div>
                      <input
                        type="file"
                        name="image"
                        accept="image/*"
                        onChange={uploadFileHandler}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              </div>

              {/* Product Details Section */}
              <div className="p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <FileText className="h-6 w-6 text-gray-400" />
                  <h2 className="text-xl font-semibold text-gray-900">
                    Product Details
                  </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Product Name */}
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2 text-sm font-medium text-gray-700">
                      <Package className="h-4 w-4 mr-2" />
                      <span>Product Name</span>
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white"
                      placeholder="Enter product name"
                    />
                  </div>

                  {/* Price */}
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2 text-sm font-medium text-gray-700">
                      <DollarSign className="h-4 w-4 mr-2" />
                      <span>Price</span>
                    </label>
                    <input
                      type="number"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white"
                      placeholder="0.00"
                      step="0.01"
                    />
                  </div>

                  {/* Quantity */}
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2 text-sm font-medium text-gray-700">
                      <Hash className="h-4 w-4 mr-2" />
                      <span>Quantity</span>
                    </label>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white"
                      placeholder="0"
                    />
                  </div>

                  {/* Brand */}
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2 text-sm font-medium text-gray-700">
                      <Building className="h-4 w-4 mr-2" />
                      <span>Brand</span>
                    </label>
                    <input
                      type="text"
                      value={brand}
                      onChange={(e) => setBrand(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white"
                      placeholder="Enter brand name"
                    />
                  </div>

                  {/* Count in Stock */}
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2 text-sm font-medium text-gray-700">
                      <Warehouse className="h-4 w-4 mr-2" />
                      <span>Count in Stock</span>
                    </label>
                    <input
                      type="number"
                      value={stock}
                      onChange={(e) => setStock(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white"
                      placeholder="0"
                    />
                  </div>

                  {/* Category */}
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2 text-sm font-medium text-gray-700">
                      <Tag className="h-4 w-4 mr-2" />
                      <span>Category</span>
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-4 py-3 mr-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white"
                    >
                      <option value="">Choose Category</option>
                      {categories?.map((c) => (
                        <option key={c._id} value={c._id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Description */}
                <div className="mt-6 space-y-2">
                  <label className="flex items-center space-x-2 text-sm font-medium text-gray-700">
                    <FileText className="h-4 w-4 mr-2" />
                    <span>Description</span>
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white resize-none"
                    placeholder="Enter product description..."
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="px-8 py-6 bg-gray-50">
                <div className="flex items-center justify-end space-x-4">
                  <div className="flex flex-row">
                    <button
                      type="button"
                      onClick={() => navigate(-1)}
                      className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-200 font-medium"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-8 py-3 mr-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center space-x-2"
                    >
                      <Package className="h-5 w-5" />
                      <span>Update</span>
                    </button>
                    <button
                      onClick={handleDelete}
                      className="px-8 py-3  bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 bg-green-600 mr-6 font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center space-x-2"
                    >
                      <Package className="h-5 w-5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductUpdate;
