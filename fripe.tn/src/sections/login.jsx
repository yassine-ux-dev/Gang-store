"use client";
import { X, Eye, EyeOff, Loader } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuthStore } from "../store/authStore";
import OAuth from "../components/OAuth";

const LuxuryLoginSidebar = ({ isOpen, onClose }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login, error } = useAuthStore();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const result = await login(formData.email, formData.password);

      if (result.success) {
        console.log("User data from store:", result.user);

        // Check if user data exists
        if (!result.user) {
          throw new Error("User data not received");
        }

        // Role-based redirection
        switch (result.user.role) {
          case "admin":
            navigate("/admin");
            break;
          case "user":
            navigate("/dashboard");
            break;
          default:
            navigate("/");
        }

        onClose?.();
      } else {
        console.error("Login failed:", result.message);
      }
    } catch (error) {
      console.error("Login error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-opacity-50 z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Sidebar */}
      <div
        className={`fixed right-0 top-0 h-full w-full lg:w-[40%] bg-white text-black z-50 transform transition-transform duration-300 ease-in-out overflow-y-auto
        ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <h1 className="text-2xl font-light tracking-wider">GANG S</h1>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-8">
          {/* Email Address Title */}
          <div>
            <h2 className="text-lg font-light mb-6">Votre Adresse Email</h2>
          </div>

          {/* Existing Account Section */}
          <div>
            <h3 className="text-base font-light mb-6">J'ai déjà un Compte</h3>

            {/* Google Sign In */}
            <OAuth onSuccess={onClose} />

            {/* Or Divider */}
            <div className="text-center mb-6">
              <span className="text-gray-400 text-sm">Ou</span>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm mb-2">
                  E-mail <span className="text-red-400">*</span>
                  <span className="text-gray-400 text-xs ml-2">
                    Champs obligatoires*
                  </span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full bg-transparent border border-gray-600 rounded-none px-4 py-3 text-black placeholder-gray-500 focus:border-black focus:outline-none transition-colors duration-200"
                  required
                />
              </div>

              {/* Password Field */}
              <div>
                <label htmlFor="password" className="block text-sm mb-2">
                  Mot de passe <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full bg-transparent border border-gray-600 rounded-none px-4 py-3 pr-12 text-black placeholder-gray-500 focus:border-black focus:outline-none transition-colors duration-200"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-black hover:text-gray-600 transition-colors duration-200"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Forgot Password */}
              {/* <div className="text-right">
                <a
                  href="#"
                  className="text-sm text-black hover:text-gray-600 underline transition-colors duration-200"
                >
                  Mot de passe oublié ?
                </a>
              </div> */}
              {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
              {/* Alternative Connection */}
              <div className="text-sm text-gray-400">
                Ou utilisez un lien de connexion unique pour vous connecter :{" "}
                <a
                  href="#"
                  className="underline hover:text-black transition-colors duration-200"
                >
                  Envoyer le lien par email
                </a>
              </div>

              {/* Sign In Button */}
              <button
                disabled={isLoading}
                type="submit"
                className="w-full bg-transparent border border-gray-600 rounded-full py-3 px-6 text-black hover:bg-black hover:text-white transition-all duration-300 font-light"
              >
                {isLoading ? (
                  <Loader className="w-6 h-6 animate-spin text-center mx-auto" />
                ) : (
                  "M'identifier"
                )}
              </button>
            </form>
          </div>

          {/* New Customer Section */}
          <div className="border-t border-gray-800 pt-8">
            <h3 className="text-base font-light mb-4">Nouveau Client</h3>
            <p className="text-sm text-black mb-6 leading-relaxed">
              Créez votre espace My LV pour une expérience d'achat
              personnalisée.
            </p>
            <button
              onClick={() => navigate("/signup")}
              className="w-full bg-transparent border border-gray-600 rounded-full py-3 px-6 text-black hover:bg-black hover:text-white transition-all duration-300 font-light"
            >
              Créer mon compte
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default LuxuryLoginSidebar;
