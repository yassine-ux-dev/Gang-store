import { useEffect, useState, useRef } from "react";
import { menuItems } from "../constants/index";
import hamburger from "../assets/icons/hamburger.svg";
import { useLocation } from "react-router-dom";
import Logo from "../assets/images/Logo.png";
import panier from "../assets/images/Panier.png";
import parametre from "../assets/images/Parametre.png";
import search from "../assets/images/Search.png";
import { X, Menu } from "lucide-react";
import LuxuryLoginSidebar from "../sections/login";
import heart from "../assets/images/heart.png";
import { useAuthStore } from "../store/authStore";
import FavoritesCounts from "./FavoritesCounts";
import { useNavigate, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useCartStore } from "./useCartStore";

const Nav = () => {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMenuContact, setContactOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { isAuthenticated, logout } = useAuthStore();
  const [openMenu, setOpenMenu] = useState(false);
  const isHomePage = location.pathname === "/";
  const isProductDetailsPage = location.pathname.includes("/product");
  const isFavoritesPage = location.pathname === "/Favorites";
  const isMyorderPage = location.pathname === "/myorders";
  const isPanierPage = location.pathname === "/panier";

  const navigate = useNavigate();
  const menuRef = useRef(null);
  const user = useAuthStore((state) => state.user);
  const getCartItems = useCartStore((state) => state.getCartItems);
  const cart = useCartStore((state) => state.cart);
  const handleLogout = () => {
    setIsLoading(true);
    logout();
    navigate("/");
    setShowMenu(false);
    // simulate 1s loading
    setTimeout(() => {
      setIsLoading(false);
      // 👉 Here you can also clear tokens, redirect, etc.
      console.log("Déconnecté !");
    }, 1000);
  };
  useEffect(() => {
    console.log("Nav useEffect triggered, user:", user);
    if (user) {
      console.log("Calling getCartItems for user:", user._id);
      getCartItems(); // fetch cart from backend
    }
  }, [user]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10); // change 50 to threshold
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Don't render the nav if user is admin
  if (isAuthenticated && user?.role === "admin") {
    return null;
  }

  return (
    <header
      className={` padding-x py-5 fixed w-full transition-all duration-300 ease-in-out z-50 ${
        !scrolled ? "bg-transparent" : "bg-white shadow-md"
      }`}
    >
      <nav className="flex justify-between items-center max-container">
        <button
          className="hidden lg:flex justify-start items-center"
          onClick={(e) => {
            e.stopPropagation(); // Prevents the click event from bubbling up
            setContactOpen(true);
          }}
        >
          <a
            href="#"
            className={`${
              scrolled ||
              isProductDetailsPage ||
              isFavoritesPage ||
              isMyorderPage
                ? "text-black"
                : "text-gray-300"
            } transition-colors duration-300 `}
          >
            +Contact us
          </a>
        </button>

        {/* Background Overlay (Only appears when menu is open) */}
        {isMenuContact && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-md z-40 transition-opacity"
            onClick={() => setContactOpen(false)}
          />
        )}

        {/* Sidebar Menu */}
        <div
          className={`fixed top-0 right-0 h-full w-[600px] bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-50 ${
            isMenuContact ? "translate-x-0" : "translate-x-full"
          }`}
          onClick={(e) => e.stopPropagation()} // Prevents clicks inside the menu from closing it
        >
          <div className="space-y-6 ml-[80px] mt-[100px]">
            {/* Close Button */}
            <div className="relative flex flex-col">
              <button
                onClick={() => setContactOpen(false)}
                className="absolute top-0 right-0 text-red-500 hover:text-red-700 p-2"
              ></button>
              <h2 className="font-playfair text-xl mb-8 uppercase tracking-[2px]">
                Nous Contacter
              </h2>
            </div>

            {/* Navigation Menu */}
            <nav className="space-y-8 font-playfair text-[#800020]">
              {/* Phone Section */}
              <div>
                <p className="block uppercase tracking-wide font-bold">
                  Nous Appeler
                </p>
                <a
                  href="tel:+33184959402"
                  className="text-black/80 hover:text-white transition-colors duration-300 font-montserrat"
                >
                  +216 55 216 440
                </a>
                <p className="text-black/60 text-sm mt-2 font-montserrat">
                  Nos conseillers clientèle sont à votre disposition pour
                  répondre à vos appels du Lundi au Dimanche de 10h à 19h, heure
                  d'Europe centrale.
                </p>
              </div>

              {/* WhatsApp Section */}
              <div>
                <p className="block uppercase tracking-wide font-bold">
                  WhatsApp-Nous
                </p>
                <p className="text-black/60 text-sm font-montserrat">
                  Nos conseillers clientèle sont à votre disposition pour
                  répondre à vos messages WhatsApp du Lundi au Dimanche de 10h à
                  19h, heure d'Europe centrale.
                </p>
              </div>

              {/* Other Links */}
              <a
                href="#"
                className="inline-block font-montserrat uppercase tracking-[2px] text-sm textblack/90 hover:text-black border-b border-black/30 hover:border-black pb-1 transition-all duration-300"
              >
                Contactez-nous
              </a>
            </nav>
          </div>
        </div>

        {/* Centered Logo */}
        <Link
          to="/"
          className={`absolute lg:left-1/2 transform transition-all duration-500 ${
            scrolled ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"
          } hidden sm:block`}
        >
          <img src={Logo} alt="Logo" width={100} height={19} />
        </Link>

        <ul className="flex-1 flex justify-end items-center gap-16 z-10">
          <li className="flex justify-end items-center gap-10">
            <a href="/panier" className="relative inline-block">
              <span className="absolute -top-2 -left-2 bg-emerald-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {cart.length}
              </span>

              <img
                src={panier}
                alt="Panier"
                className={`w-5 h-5 sm:w-4 sm:h-4 transition duration-300 ${
                  scrolled ||
                  isProductDetailsPage ||
                  isFavoritesPage ||
                  isMyorderPage
                    ? "filter brightness-0"
                    : "filter invert brightness-0"
                }`}
              />
            </a>

            <button
              onClick={() => {
                if (isAuthenticated) {
                  setShowMenu((prev) => !prev);
                } else {
                  console.log("Login button clicked, opening modal");
                  setIsLoginOpen(true); // ✅ ouvrir la modale de login
                }
              }}
              className="p-2 transition duration-300"
            >
              <img
                src={parametre}
                alt="Paramètres"
                className={`w-5 h-5 sm:w-4 sm:h-4 transition duration-300 ${
                  scrolled ||
                  isProductDetailsPage ||
                  isFavoritesPage ||
                  isMyorderPage
                    ? "filter brightness-0"
                    : "filter invert brightness-0"
                }`}
              />
            </button>

            {isLoading && (
              <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
                <div className="text-center">
                  <svg
                    className="animate-spin h-10 w-10 text-emerald-600 mx-auto mb-4"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8H4z"
                    ></path>
                  </svg>
                  <p className="text-gray-600 text-lg font-medium">
                    Déconnexion...
                  </p>
                </div>
              </div>
            )}

            {isAuthenticated && showMenu && !isLoading && (
              <div className="absolute  sm:right-4 md:right-10 lg:right-40 mt-[110px] lg:mt-[120px] w-44 sm:w-48 md:w-52 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                <button
                  onClick={() => {
                    navigate("/myorders");
                    setShowMenu(false);
                  }}
                  className="flex items-center w-full text-left px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-150 group"
                >
                  <span className="font-medium">Profil</span>
                </button>

                <button
                  onClick={handleLogout}
                  className="flex items-center w-full text-left px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm text-red-600 hover:bg-red-50 transition-colors duration-150 group"
                  disabled={isLoading}
                >
                  <span className="font-medium">
                    {isLoading ? "Déconnexion..." : "Déconnexion"}
                  </span>
                </button>
              </div>
            )}

            <LuxuryLoginSidebar
              isOpen={isLoginOpen}
              onClose={() => setIsLoginOpen(false)}
            />
            <a
              href="/Favorites"
              className="relative inline-block"
              aria-label="Favorites"
            >
              <div className="absolute -top-10 left-2  text-white text-xs rounded-full px-1.5 py-0.5">
                <FavoritesCounts />
              </div>
              <img
                src={heart}
                alt="Heart icon"
                className={`w-5 h-5 sm:w-4 sm:h-4 transition duration-300 ${
                  scrolled ||
                  isProductDetailsPage ||
                  isFavoritesPage ||
                  isMyorderPage
                    ? "filter brightness-0"
                    : "filter invert brightness-0"
                }`}
              />
            </a>

            {/* زر القائمة الجانبية */}
            <button onClick={() => setIsMenuOpen(true)}>
              <img
                src={hamburger}
                alt="Hamburger"
                className={`w-5 h-5 sm:w-4 sm:h-4 transition duration-300 ${
                  scrolled ||
                  isProductDetailsPage ||
                  isFavoritesPage ||
                  isMyorderPage
                    ? "filter brightness-0"
                    : "filter invert brightness-0"
                }`}
              />
            </button>

            {/* Menu Overlay (only appears when menu is open) */}
            {isMenuOpen && (
              <div
                className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-md z-40 transition-opacity"
                onClick={() => setIsMenuOpen(false)}
              />
            )}

            {/* Sliding Menu */}
            <div
              className={`fixed top-0 right-0 h-full lg:w-[600px] w-full bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-50 ${
                isMenuOpen ? "translate-x-0" : "translate-x-full"
              }`}
            >
              {/* Header with Close Button */}
              <div className="flex items-center justify-start p-6 pb-8 border-b border-gray-100">
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center text-black hover:text-gray-600 transition-colors"
                >
                  <X className="h-5 w-5 mr-3" />
                  <span className="text-sm font-medium">Fermer</span>
                </button>
              </div>

              {/* Navigation Menu */}
              <nav className="p-6 pt-12">
                <div className="space-y-8">
                  {menuItems.map((item, index) => (
                    <a
                      key={index}
                      href="#"
                      className="block uppercase tracking-wide font-bold text-[#800020] hover:tracking-wider hover:text-gray-600 transition-all duration-300 text-lg"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              </nav>
            </div>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Nav;
