import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

export default function VerifyEmail() {
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);
  const inputRefs = useRef([]);
  const navigate = useNavigate();

  const isCodeComplete = code.every((digit) => digit !== "");

  const handleInputChange = (index, value) => {
    const newCode = [...code];

    if (value.length > 1) {
      const pastedCode = value.slice(0, 6).split("");
      for (let i = 0; i < 6; i++) {
        newCode[i] = pastedCode[i] || "";
      }
      setCode(newCode);
      const lastFilledIndex = newCode.findLastIndex((digit) => digit !== "");
      const focusIndex = lastFilledIndex < 5 ? lastFilledIndex + 1 : 5;
      inputRefs.current[focusIndex]?.focus();
    } else {
      newCode[index] = value;
      setCode(newCode);
      if (value && index < 5) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isCodeComplete) return;

    const verificationCode = code.join("");
    try {
      setIsLoading(true);
      await verifyEmail(verificationCode);
      toast.success("Email verified successfully");
      navigate("/");
    } catch (error) {
      console.log(error);
      toast.error("Verification failed");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isCodeComplete) {
      handleSubmit(new Event("submit"));
    }
  }, [code]);

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4">
      {/* Background animation */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-700">
        <motion.div
          className="absolute inset-0 opacity-30"
          animate={{
            background: [
              "radial-gradient(circle at 20% 50%, rgba(16, 185, 129, 0.3) 0%, transparent 50%)",
              "radial-gradient(circle at 80% 20%, rgba(16, 185, 129, 0.3) 0%, transparent 50%)",
              "radial-gradient(circle at 40% 80%, rgba(16, 185, 129, 0.3) 0%, transparent 50%)",
              "radial-gradient(circle at 20% 50%, rgba(16, 185, 129, 0.3) 0%, transparent 50%)",
            ],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute inset-0 opacity-20"
          animate={{
            background: [
              "radial-gradient(circle at 60% 30%, rgba(5, 150, 105, 0.4) 0%, transparent 60%)",
              "radial-gradient(circle at 30% 70%, rgba(5, 150, 105, 0.4) 0%, transparent 60%)",
              "radial-gradient(circle at 70% 60%, rgba(5, 150, 105, 0.4) 0%, transparent 60%)",
              "radial-gradient(circle at 60% 30%, rgba(5, 150, 105, 0.4) 0%, transparent 60%)",
            ],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />
      </div>

      {/* Form container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="w-full max-w-md bg-slate-800/90 backdrop-blur-sm border border-slate-700 rounded-lg overflow-hidden shadow-xl">
          {/* Header */}
          <div className="text-center space-y-2 p-6">
            <h2 className="text-2xl font-semibold text-emerald-400">
              Verify Your Email
            </h2>
            <p className="text-slate-300">
              Enter the 6-digit code sent to your email address.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="space-y-6 px-6 pb-6">
              {/* Code inputs */}
              <div className="flex justify-center gap-3">
                {code.map((digit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 * index }}
                  >
                    <input
                      ref={(el) => (inputRefs.current[index] = el)}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleInputChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      className="w-12 h-12 text-center text-lg font-semibold bg-slate-700 border border-slate-600 text-white focus:border-emerald-400 focus:outline-none rounded"
                    />
                  </motion.div>
                ))}
              </div>

              {/* Submit button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <button
                  type="submit"
                  disabled={!isCodeComplete || isLoading}
                  className={`w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-3 rounded-md transition-colors flex items-center justify-center ${
                    (!isCodeComplete || isLoading) &&
                    "opacity-50 cursor-not-allowed"
                  }`}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    "Verify Email"
                  )}
                </button>
              </motion.div>

              {/* Resend code */}
              <motion.div
                className="text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 1 }}
              >
                <button
                  type="button"
                  className="text-sm text-slate-400 hover:text-emerald-400 transition-colors"
                  onClick={() => toast("Resend code")}
                >
                  Didn't receive the code? Resend
                </button>
              </motion.div>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
}

// Mock function - replace with your actual API call
async function verifyEmail(code) {
  return new Promise((resolve) => setTimeout(resolve, 1000));
}
