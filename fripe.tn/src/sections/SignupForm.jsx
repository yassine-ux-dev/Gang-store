"use client";
import { Loader } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import PasswordStrengthMeter from "../components/PasswordStrengthMeter";
import { useAuthStore } from "../store/authStore";
import Logo from "../assets/images/Logo.png";
import OAuth from "../components/OAuth";

export default function SignupForm(onClose) {
  const [showPassword, setShowPassword] = useState(false);
  const [prenom, setPrenom] = useState("");
  const [name, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { signup, error, isLoading } = useAuthStore();
  const [successMessage, setSuccessMessage] = useState("");
  const [apiError, setApiError] = useState("");

  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();
    setApiError("");
    setSuccessMessage("");

    try {
      const result = await signup(email, password, name, prenom);

      if (result?.success) {
        setSuccessMessage("Inscription réussie!");

        navigate("/Dashboard");
      } else {
        setApiError(result?.message || "Inscription échouée");
      }
    } catch (err) {
      setApiError("Une erreur est survenue lors de l'inscription");
      console.error("Signup error:", err);
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 p-6">
      {/* Logo with responsive sizing */}
      <div className="flex justify-start items-start mb-8">
        <a href="/">
          <img src={Logo} alt="Logo" className="w-32 md:w-40 h-auto" />
        </a>
      </div>

      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-light mb-8">Créez votre compte</h1>

        {/* Google Sign In Button */}
        <OAuth onSuccess={onClose} />

        <p className="text-sm text-gray-600 mb-4">
          Créez votre compte pour une expérience d'achat personnalisée.
        </p>

        <p className="text-sm text-gray-600 mb-8">
          Vous avez déjà un compte MyLV?{" "}
          <a
            href="/login"
            className="underline text-gray-900 hover:text-gray-700"
          >
            Cliquez ici
          </a>
        </p>

        <div className="text-right mb-6">
          <span className="text-sm text-gray-500">Champs obligatoires *</span>
        </div>

        <form className="space-y-6" onSubmit={handleSignUp}>
          {/* Display API error if exists */}
          {apiError && (
            <div className="text-red-600 font-semibold">{apiError}</div>
          )}

          {/* Display success message if exists */}
          {successMessage && (
            <div className="text-green-600 font-semibold">{successMessage}</div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-6">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm mb-2 text-gray-700"
                >
                  Adresse email*
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:border-gray-500 px-3 py-2 rounded"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-sm mb-2 text-gray-700"
                >
                  Mot de passe*
                </label>
                <div className="relative">
                  <input
                    id="password"
                    value={password}
                    type={showPassword ? "text" : "password"}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:border-gray-500 pr-10 px-3 py-2 rounded"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                  {error && (
                    <p className="text-red-600 font-semibold mt-2">{error}</p>
                  )}
                  <PasswordStrengthMeter password={password} />
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <div>
                <label
                  htmlFor="firstName"
                  className="block text-sm mb-2 text-gray-700"
                >
                  Prénom*
                </label>
                <input
                  id="firstName"
                  value={prenom}
                  onChange={(e) => setPrenom(e.target.value)}
                  required
                  className="w-full bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:border-gray-500 px-3 py-2 rounded"
                />
              </div>

              <div>
                <label
                  htmlFor="lastName"
                  className="block text-sm mb-2 text-gray-700"
                >
                  Nom*
                </label>
                <input
                  id="lastName"
                  value={name}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                  className="w-full bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:border-gray-500 px-3 py-2 rounded"
                />
              </div>
            </div>
          </div>

          {/* Newsletter Checkbox */}
          <div className="flex items-start space-x-3 mt-8">
            <input
              type="checkbox"
              id="newsletter"
              className="mt-1 accent-gray-900"
            />
            <label
              htmlFor="newsletter"
              className="text-sm text-gray-600 leading-relaxed"
            >
              Souscrivez pour recevoir la Newsletter Louis Vuitton. En vous
              abonnant, vous acceptez nos{" "}
              <a
                href="#"
                className="underline text-gray-900 hover:text-gray-700"
              >
                Mentions Légales
              </a>
              .
            </label>
          </div>

          {/* Continue Button */}
          <div className="flex justify-end mt-8">
            <button
              type="submit"
              disabled={isLoading}
              className="bg-gray-900 text-white hover:bg-gray-700 px-12 py-3 rounded-full font-medium transition-colors"
            >
              {isLoading ? (
                <Loader className="animate-spin mx-auto" size={24} />
              ) : (
                "S'inscrire"
              )}
            </button>
          </div>

          <p className="text-sm text-gray-500 text-right mt-4">
            Vous allez recevoir un code d'activation par email afin
            <br />
            de valider la création de votre compte.
          </p>
        </form>
      </div>
    </div>
  );
}
