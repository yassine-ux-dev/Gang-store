import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { useFetchCategoriesQuery } from "../../src/api/categoryApiSlice";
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
  CheckCircle,
  AlertCircle,
  Loader,
} from "lucide-react";
import {
  useUploadProductImageMutation,
  useCreateProductMutation,
} from "../../src/api/productApiSice";

const ProductList = () => {
  const [image, setImage] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState("");
  const [brand, setBrand] = useState("");
  const [stock, setStock] = useState("");
  const [imageUrl, setImageUrl] = useState(null);
  const navigate = useNavigate();

  const [uploadProductImage] = useUploadProductImageMutation();
  const [createProduct] = useCreateProductMutation();
  const { data: categories, isLoading, isError } = useFetchCategoriesQuery();

  // Enhanced loading state with skeleton
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
        <div className="ml-64 flex-1 flex items-center justify-center">
          <div className="bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4 border border-gray-700/50">
            <div className="text-center">
              <div className="relative mb-6">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-600 border-t-blue-500 mx-auto"></div>
                <div
                  className="absolute inset-0 rounded-full border-4 border-transparent border-t-purple-500 animate-spin mx-auto"
                  style={{
                    animationDirection: "reverse",
                    animationDuration: "1.5s",
                  }}
                ></div>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                Loading Categories
              </h3>
              <p className="text-gray-400 text-sm">
                Please wait while we fetch the data...
              </p>
              <div className="mt-4 flex justify-center space-x-1">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                <div
                  className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"
                  style={{ animationDelay: "0.1s" }}
                ></div>
                <div
                  className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
        <div className="ml-64 flex-1 flex items-center justify-center">
          <div className="bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4 border border-red-500/30">
            <div className="text-center">
              <div className="relative mb-6">
                <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-900/50 mb-4 shadow-lg">
                  <Package className="h-8 w-8 text-red-400 animate-pulse" />
                </div>
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">!</span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Failed to Load Categories
              </h3>
              <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                We encountered an issue while loading the categories. This might
                be due to a network problem or server issue.
              </p>
              <div className="space-y-3">
                <button
                  onClick={() => window.location.reload()}
                  className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-medium py-3 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  Try Again
                </button>
                <button
                  onClick={() => navigate(-1)}
                  className="w-full bg-gray-700 hover:bg-gray-600 text-gray-300 font-medium py-2 px-4 rounded-lg transition-colors duration-200"
                >
                  Go Back
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const uploadFileHandler = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await uploadProductImage(formData).unwrap();
      toast.success(res.message);

      const normalizedPath = res.image.replace(/\\/g, "/");
      setImage(file);
      setImageUrl(normalizedPath);
    } catch (error) {
      toast.error(error?.data?.message || error.error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !image ||
      !name ||
      !description ||
      !price ||
      !category ||
      !quantity ||
      !brand
    ) {
      toast.error("All fields are required");
      return;
    }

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

      const response = await createProduct(formData).unwrap();
      toast.success("Product created successfully!");
      navigate("/");
    } catch (error) {
      console.error("Submission error:", error);
      toast.error(error?.data?.message || "Product creation failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Main Content with proper margin for fixed sidebar */}
      <div className="ml-64 transition-all duration-300">
        <div className="container mx-auto px-6 py-8">
          {/* Header */}
          <div className="mb-8 mt-6">
            <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl p-8 border border-white/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-3 rounded-2xl shadow-lg">
                    <Package className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-slate-800 mb-1">
                      Create New Product
                    </h1>
                    <p className="text-slate-600">
                      Add a new product to your inventory with detailed
                      information and high-quality images
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Form */}
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl overflow-hidden border border-white/30">
            <form
              onSubmit={handleSubmit}
              className="divide-y divide-slate-200/50"
              encType="multipart/form-data"
            >
              {/* Image Upload Section */}
              <div className="p-8">
                <div className="flex items-center space-x-3 mb-8">
                  <h2 className="text-xl font-semibold text-slate-800">
                    Product Image
                  </h2>
                </div>

                <div className="space-y-6">
                  {imageUrl && (
                    <div className="flex justify-center">
                      <div className="relative group">
                        <img
                          src={`http://localhost:3000${imageUrl}`}
                          alt="Preview"
                          className="max-h-80 w-auto rounded-2xl shadow-lg object-cover group-hover:shadow-xl transition-all duration-300 border border-slate-200"
                          style={{ height: "300px" }}
                        />
                        <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-300"></div>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-center w-full">
                    <label className="group relative flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-slate-300 rounded-3xl cursor-pointer transition-all duration-300 hover:border-blue-500 hover:bg-blue-50/30 bg-slate-50/50">
                      <div className="flex flex-col items-center justify-center pt-6 pb-8">
                        <div className="relative mb-4">
                          <Upload className="w-12 h-12 text-slate-400 group-hover:text-blue-500 transition-all duration-300 group-hover:scale-110 transform" />
                          <div className="absolute -inset-3 bg-blue-500/10 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300"></div>
                        </div>
                        <p className="mb-3 text-lg text-slate-700 group-hover:text-slate-800 transition-colors duration-200">
                          <span className="font-semibold text-blue-600 group-hover:text-blue-700">
                            Click to upload
                          </span>{" "}
                          <span className="hidden sm:inline">
                            or drag and drop
                          </span>
                        </p>
                        <p className="text-sm text-slate-500 group-hover:text-slate-600 transition-colors duration-200">
                          PNG, JPG, GIF, WebP up to 10MB
                        </p>
                        <div className="mt-3 flex items-center space-x-2 text-xs text-slate-500">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span>Secure upload with encryption</span>
                        </div>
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
                <div className="flex items-center space-x-3 mb-8">
                  <h2 className="text-xl font-semibold text-slate-800">
                    Product Details
                  </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Product Name */}
                  <div className="space-y-3">
                    <label className="flex items-center space-x-2 text-sm font-semibold text-slate-700">
                      <Package className="h-4 w-4 text-blue-500" />
                      <span>Product Name</span>
                    </label>
                    <div className="relative group">
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-4 border border-slate-300 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 bg-white/80 hover:bg-white hover:border-slate-400 shadow-sm focus:shadow-md text-slate-800 placeholder-slate-400"
                        placeholder="Enter product name"
                      />
                      {name && (
                        <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Price */}
                  <div className="space-y-3">
                    <label className="flex items-center space-x-2 text-sm font-semibold text-slate-700">
                      <DollarSign className="h-4 w-4 text-green-500" />
                      <span>Price</span>
                    </label>
                    <div className="relative group grid grid-cols-2  space-x-4">
                      <DollarSign className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-green-500 transition-colors duration-200" />
                      <input
                        type="number"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        className="w-full px-4 py-4 pl-12 border border-slate-300 rounded-2xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-300 bg-white/80 hover:bg-white hover:border-slate-400 shadow-sm focus:shadow-md text-slate-800 placeholder-slate-400"
                        placeholder="0.00"
                        step="0.01"
                      />
                      {price && (
                        <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="space-y-3">
                    <label className="flex items-center space-x-2 text-sm font-semibold text-slate-700">
                      <Hash className="h-4 w-4 text-purple-500" />
                      <span>Quantity</span>
                    </label>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      className="w-full px-4 py-4 border border-slate-300 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 bg-white/80 hover:bg-white hover:border-slate-400 shadow-sm focus:shadow-md text-slate-800 placeholder-slate-400"
                      placeholder="0"
                    />
                  </div>

                  {/* Brand */}
                  <div className="space-y-3">
                    <label className="flex items-center space-x-2 text-sm font-semibold text-slate-700">
                      <Building className="h-4 w-4 text-indigo-500" />
                      <span>Brand</span>
                    </label>
                    <input
                      type="text"
                      value={brand}
                      onChange={(e) => setBrand(e.target.value)}
                      className="w-full px-4 py-4 border border-slate-300 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-300 bg-white/80 hover:bg-white hover:border-slate-400 shadow-sm focus:shadow-md text-slate-800 placeholder-slate-400"
                      placeholder="Enter brand name"
                    />
                  </div>

                  {/* Count in Stock */}
                  <div className="space-y-3">
                    <label className="flex items-center space-x-2 text-sm font-semibold text-slate-700">
                      <Warehouse className="h-4 w-4 text-orange-500" />
                      <span>Count in Stock</span>
                    </label>
                    <input
                      type="number"
                      value={stock}
                      onChange={(e) => setStock(e.target.value)}
                      className="w-full px-4 py-4 border border-slate-300 rounded-2xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-300 bg-white/80 hover:bg-white hover:border-slate-400 shadow-sm focus:shadow-md text-slate-800 placeholder-slate-400"
                      placeholder="0"
                    />
                  </div>

                  {/* Category */}
                  <div className="space-y-3">
                    <label className="flex items-center space-x-2 text-sm font-semibold text-slate-700">
                      <Tag className="h-4 w-4 text-pink-500" />
                      <span>Category</span>
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-4 py-4 border border-slate-300 rounded-2xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all duration-300 bg-white/80 hover:bg-white hover:border-slate-400 shadow-sm focus:shadow-md text-slate-800"
                    >
                      <option value="" className="text-slate-400">
                        Choose Category
                      </option>
                      {categories?.map((c) => (
                        <option
                          key={c._id}
                          value={c._id}
                          className="text-slate-800"
                        >
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Description */}
                <div className="mt-8 space-y-3">
                  <label className="flex items-center space-x-2 text-sm font-semibold text-slate-700">
                    <FileText className="h-4 w-4 text-teal-500" />
                    <span>Description</span>
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={5}
                    className="w-full px-4 py-4 border border-slate-300 rounded-2xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all duration-300 bg-white/80 hover:bg-white hover:border-slate-400 shadow-sm focus:shadow-md resize-none text-slate-800 placeholder-slate-400"
                    placeholder="Enter a detailed product description..."
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="px-8 py-6 bg-slate-50/50 backdrop-blur-sm">
                <div className="flex items-center justify-end space-x-4">
                  <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="px-8 py-3 border border-slate-300 rounded-2xl text-slate-700 hover:bg-slate-100 hover:border-slate-400 transition-all duration-200 font-medium shadow-sm hover:shadow-md"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={!name || !price || !category || !description}
                    className="px-10 py-3 bg-gradient-to-r  text-black rounded-2xl hover:from-blue-700 hover:via-purple-700 hover:to-indigo-800 disabled:from-slate-400 disabled:to-slate-500 disabled:cursor-not-allowed transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover:scale-105 active:scale-95 flex items-center space-x-3 group"
                  >
                    <Package className="h-5 w-5 group-hover:rotate-12 transition-transform duration-200" />
                    <span>Create Product</span>
                    <div className="w-2 h-2 bg-white/40 rounded-full animate-pulse"></div>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductList;
