import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useGetProductsQuery } from "../api/productApiSice";
import { useFetchCategoriesQuery } from "../api/categoryApiSlice";
import Product from "../../Product/product";
import Nav from "../components/Nav";
import Footer from "../Footer";
import { useEffect, useState } from "react";

// Import your background images
import back from "../assets/images/back.png";
import Tshirt from "../assets/images/T-shirt.jpg";
// import Shirt from "../assets/images/shirt.jpg";
import Vest from "../assets/images/vest.jpg";
// import Short from "../assets/images/short.jpg";
// import Trouser from "../assets/images/trouser.jpg";
// import Jeans from "../assets/images/jeans.jpg";

const CategoryPage = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { slug } = useParams();
  const navigate = useNavigate();
  const { data: products } = useGetProductsQuery({ keyword: "" });
  const { data: categories } = useFetchCategoriesQuery();

  // Map routes to images
  const backgroundImages = {
    "t-shirt": Tshirt,
    // shirt: Shirt,
    vests: Vest,
    // shorts: Short,
    // trousers: Trouser,
    // jeans: Jeans,
  };

  // Find the category by slug
  let category;
  let filteredProducts;
  let isAllProducts = false;

  if (slug === "tous-les-produits") {
    navigate("/");
    return;
  } else {
    category = categories?.find(
      (cat) => cat.name.toLowerCase().replace(/\s+/g, "-") === slug
    );

    if (!category) {
      return <div>Category not found</div>;
    }

    // Filter products by category
    filteredProducts =
      products?.products?.filter(
        (product) => product.category === category._id
      ) || [];
  }

  // Choose background image (default = back.png if not found)
  const backgroundImage = backgroundImages[slug] || back;

  return (
    <>
      <Nav />

      <section className="py-8 px-4">
        <h1 className="text-2xl font-bold text-center mb-8">{category.name}</h1>

        {/* Categories Navbar */}
        <nav className="border-t bg-white -mt-4">
          <div className="flex flex-wrap justify-center gap-6 px-4 py-4 md:gap-8">
            <button
              className={`text-xs font-medium transition-colors md:text-sm ${
                isAllProducts
                  ? "text-white hover:text-gray-300"
                  : "text-gray-800 hover:text-gray-600"
              }`}
              onClick={() => navigate("/category/tous-les-produits")}
            >
              Tous les produits
            </button>
            {categories?.map((category) => (
              <button
                key={category._id}
                className="text-xs font-medium text-gray-800 transition-colors hover:text-gray-600 md:text-sm"
                onClick={() =>
                  navigate(
                    `/category/${category.name
                      .toLowerCase()
                      .replace(/\s+/g, "-")}`
                  )
                }
              >
                {category.name}
              </button>
            ))}
          </div>
        </nav>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <Product key={product._id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="text-center text-gray-600">
            No products in this category yet.
          </p>
        )}
      </section>

      <Footer />
    </>
  );
};

export default CategoryPage;
