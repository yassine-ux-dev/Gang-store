import back from "../assets/images/back.png";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
// import HommeSpace from "../sections/HommeSpace";
import Nav from "../components/Nav";
import Footer from "../Footer";
// import ProductCarousel from "../../src/components/ProductCarousel";
import { useGetProductsQuery } from "../api/productApiSice";
import { useFetchCategoriesQuery } from "../api/categoryApiSlice";
import Product from "../../Product/product";
const Hero = () => {
  const {
    data: products,
    isLoading: productsLoading,
    error: productsError,
  } = useGetProductsQuery({ keyword: "" });
  const {
    data: categories,
    isLoading: categoriesLoading,
    error: categoriesError,
  } = useFetchCategoriesQuery();
  const navigate = useNavigate();

  console.log(
    "API response:",
    products,
    "Loading:",
    productsLoading,
    "Error:",
    productsError
  );
  console.log(
    "Categories:",
    categories,
    "Loading:",
    categoriesLoading,
    "Error:",
    categoriesError
  );

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCategoryClick = (category) => {
    console.log("Selected category:", category);
    const path = `/category/${category.toLowerCase().replace(/\s+/g, "-")}`;
    navigate(path);
  };

  return (
    <>
      <section>
        <Nav />
      </section>
      <section
        id="hero"
        className="relative flex items-center justify-center h-[800px] overflow-hidden"
      >
        {/* Background Image */}
        <img
          src={back}
          alt="Background"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />

        {/* Overlay Content */}
        <div
          className={`relative z-10 flex flex-col justify-center items-center transition-all duration-500 ${
            scrolled
              ? "opacity-0 translate-y-0"
              : "opacity-100 -translate-y-1/2"
          }`}
        >
          <h1 className="text-white text-[40vw] font-serif font-bold tracking-wide mix-blend-difference animate-fadeIn">
            <a
              href="https://www.fontspace.com/category/star-wars"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Star Wars fonts"
            >
              <img
                src="https://see.fontimg.com/api/rf5/DOz70/ZmI3NDk0YjFiNmJkNGFmMjlhNWE4YjY1MzNkMzNmZmUudHRm/R0FORyBTVE9SRQ/masiku.png?r=fs&h=189&w=1000&fg=ffffff&bg=ffffff&tb=1&s=189"
                alt="Star Wars fonts"
                style={{ maxWidth: "100%", height: "" }}
              />
            </a>
          </h1>
        </div>
      </section>

      {/* Categories & Content with tight spacing */}
      <div className="-mt-4 bg-white px-4 py-6 text-center">
        <p className="mx-auto max-w-4xl text-sm text-gray-700 md:text-base">
          Basic T-shirt and jeans? Now we're cooking. If you're all about styles
          you can mix-and-match, scroll our Basics edit for basic hoodies and
          joggers that'll...
        </p>
      </div>

      {/* Navigation Menu */}
      <nav className="border-t bg-white -mt-4">
        <div className="flex flex-wrap justify-center gap-6 px-4 py-4 md:gap-8">
          {categories?.map((category) => (
            <button
              key={category._id}
              className="text-xs font-medium text-gray-800 transition-colors hover:text-gray-600 md:text-sm"
              onClick={() => handleCategoryClick(category.name)}
            >
              {category.name}
            </button>
          ))}
        </div>
      </nav>
      <section className="w-full h-full px-4 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products?.products?.map((product) => (
            <Product key={product._id} product={product} />
          ))}
        </div>
      </section>
      <section>
        <Footer />
      </section>
    </>
  );
};

export default Hero;
