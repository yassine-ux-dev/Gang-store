import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { useAuthStore } from "../store/authStore";
import { useState } from "react";
import { app } from "../../src/firebase";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
const OAuth = ({ onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const auth = getAuth(app);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const setAuth = useAuthStore((state) => state.setAuth);

  const handleGoogleSignIn = async () => {
    if (loading) return;
    setLoading(true);

    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });

    try {
      const resultsFromGoogle = await signInWithPopup(auth, provider);
      console.log(resultsFromGoogle);
      const res = await fetch("http://localhost:3000/api/auth/google", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          name: resultsFromGoogle.user.displayName,
          email: resultsFromGoogle.user.email,
          googlePhotoUrl: resultsFromGoogle.user.photoURL,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setAuth(data.user, data.token);
        onSuccess?.();
        navigate("/");
      } else {
        console.error("Google login failed:", data.message);
      }
    } catch (error) {
      console.error("Firebase Google sign in error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleGoogleSignIn}
      className="w-full bg-transparent border border-gray-600 rounded-full py-3 px-6 mb-6 flex items-center justify-center gap-3 hover:border-gray-400 transition-colors duration-200"
    >
      {/* Google Icon */}
      <svg className="w-5 h-5" viewBox="0 0 24 24">
        {/* paths here */}
      </svg>
      <span className="text-sm">Se connecter avec Google</span>
    </button>
  );
};

export default OAuth;
