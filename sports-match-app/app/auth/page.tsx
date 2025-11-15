"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AuthPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [step, setStep] = useState(1); // 1: phone, 2: otp, 3: profile
  const [formData, setFormData] = useState({
    phone: "",
    otp: "",
    name: "",
    gender: "male",
    preferredSports: [] as string[],
  });

  const sports = ["Cricket", "Football", "Badminton", "Tennis", "Basketball", "Pool", "Chess", "Carrom", "Table Tennis", "Volleyball"];

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate OTP sent
    setStep(2);
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      // Login successful
      localStorage.setItem("user", JSON.stringify({ phone: formData.phone, name: "User" }));
      router.push("/dashboard");
    } else {
      // Move to profile setup
      setStep(3);
    }
  };

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Save user data
    localStorage.setItem("user", JSON.stringify(formData));
    router.push("/dashboard");
  };

  const toggleSport = (sport: string) => {
    setFormData(prev => ({
      ...prev,
      preferredSports: prev.preferredSports.includes(sport)
        ? prev.preferredSports.filter(s => s !== sport)
        : [...prev.preferredSports, sport]
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
            ⚽ SportMatch
          </Link>
          <p className="text-gray-600 mt-2">
            {isLogin ? "Welcome back!" : "Join the community"}
          </p>
        </div>

        {/* Auth Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Toggle Login/Signup */}
          <div className="flex bg-gray-100 rounded-full p-1 mb-6">
            <button
              onClick={() => { setIsLogin(true); setStep(1); }}
              className={`flex-1 py-2 rounded-full font-semibold transition-all ${isLogin ? 'bg-white shadow-md text-blue-600' : 'text-gray-600'}`}
            >
              Login
            </button>
            <button
              onClick={() => { setIsLogin(false); setStep(1); }}
              className={`flex-1 py-2 rounded-full font-semibold transition-all ${!isLogin ? 'bg-white shadow-md text-blue-600' : 'text-gray-600'}`}
            >
              Sign Up
            </button>
          </div>

          {/* Step 1: Phone Number */}
          {step === 1 && (
            <form onSubmit={handlePhoneSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Phone Number
                </label>
                <div className="flex">
                  <span className="inline-flex items-center px-4 bg-gray-100 border border-r-0 border-gray-300 rounded-l-lg text-gray-600">
                    +91
                  </span>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="9876543210"
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-r-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    required
                    pattern="[0-9]{10}"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  We'll send you a verification code
                </p>
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
              >
                Send OTP
              </button>
            </form>
          )}

          {/* Step 2: OTP Verification */}
          {step === 2 && (
            <form onSubmit={handleOtpSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Enter OTP
                </label>
                <input
                  type="text"
                  value={formData.otp}
                  onChange={(e) => setFormData({ ...formData, otp: e.target.value })}
                  placeholder="123456"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-center text-2xl tracking-widest"
                  required
                  pattern="[0-9]{6}"
                  maxLength={6}
                />
                <p className="text-xs text-gray-500 mt-2 text-center">
                  Sent to +91 {formData.phone}
                </p>
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
              >
                Verify & Continue
              </button>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-full py-2 text-gray-600 hover:text-blue-600 transition-colors"
              >
                Change Number
              </button>
            </form>
          )}

          {/* Step 3: Profile Setup (Only for Signup) */}
          {step === 3 && !isLogin && (
            <form onSubmit={handleProfileSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Gender
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {["male", "female", "other"].map((gender) => (
                    <button
                      key={gender}
                      type="button"
                      onClick={() => setFormData({ ...formData, gender })}
                      className={`py-2 rounded-lg font-semibold capitalize transition-all ${
                        formData.gender === gender
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {gender}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Preferred Sports (Select multiple)
                </label>
                <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto">
                  {sports.map((sport) => (
                    <button
                      key={sport}
                      type="button"
                      onClick={() => toggleSport(sport)}
                      className={`py-2 px-3 rounded-lg text-sm font-semibold transition-all ${
                        formData.preferredSports.includes(sport)
                          ? 'bg-green-600 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {sport}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
              >
                Complete Profile
              </button>
            </form>
          )}

          {/* Safety Note */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-xs text-gray-600 text-center">
              🛡️ Your safety is our priority. All users are verified and rated.
            </p>
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <Link href="/" className="text-gray-600 hover:text-blue-600 transition-colors">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
