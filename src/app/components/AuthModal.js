'use client';

import React, { useState } from 'react';
import { X, Eye, EyeOff, Loader2, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function AuthModal({ initialMode = 'signup', onClose, onAuthSuccess }) {
  const [mode, setMode] = useState(initialMode); // 'signup' | 'login'
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Form fields matching your exact wireframe structure
  const [formData, setFormData] = useState({
    fullName: '',
    username: '',
    email: '',
    gender: '',
    age: '',
    phone: '',
    preferredLanguage: 'en',
    password: '',
    confirmPassword: '',
    agreedToTerms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (mode === 'signup') {
      if (formData.password !== formData.confirmPassword) {
        setErrorMsg('Passwords do not match.');
        return;
      }
      if (formData.password.length < 6) {
        setErrorMsg('Password must be at least 6 characters.');
        return;
      }
      if (!formData.agreedToTerms) {
        setErrorMsg('Please agree to the Terms and Privacy Policy.');
        return;
      }

      setLoading(true);
      try {
        // 1. Register user in Supabase Auth
        const { data: authData, error: signUpError } = await supabase.auth.signUp({
          email: formData.email.trim(),
          password: formData.password,
          options: {
            data: {
              full_name: formData.fullName.trim(),
              username: formData.username.trim(),
              preferred_language: formData.preferredLanguage,
            },
          },
        });

        if (signUpError) throw signUpError;

        // 2. Save extended profile record in Supabase `profiles` table
        if (authData?.user) {
          const { error: profileError } = await supabase.from('profiles').upsert({
            id: authData.user.id,
            full_name: formData.fullName.trim(),
            username: formData.username.trim(),
            email: formData.email.trim(),
            gender: formData.gender || null,
            age: formData.age ? parseInt(formData.age, 10) : null,
            phone: formData.phone.trim() || null,
            preferred_language: formData.preferredLanguage,
          });

          if (profileError) {
            console.warn('Profile insert warning:', profileError.message);
          }
        }

        setSuccessMsg('Account created successfully! Welcome to መልሕቅ.');
        if (onAuthSuccess && authData?.user) {
          onAuthSuccess(authData.user);
        }
        setTimeout(() => {
          onClose?.();
        }, 1200);
      } catch (err) {
        setErrorMsg(err.message || 'Could not create account. Please try again.');
      } finally {
        setLoading(false);
      }
    } else {
      // SIGN IN MODE
      setLoading(true);
      try {
        const { data, error: signInError } = await supabase.auth.signInWithPassword({
          email: formData.email.trim(),
          password: formData.password,
        });

        if (signInError) throw signInError;

        setSuccessMsg('Signed in successfully!');
        if (onAuthSuccess && data?.user) {
          onAuthSuccess(data.user);
        }
        setTimeout(() => {
          onClose?.();
        }, 900);
      } catch (err) {
        setErrorMsg(err.message || 'Invalid email or password.');
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#2E1065]/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      {/* Larger, Spacious White Card with Royal Purple Header Banner */}
      <div className="bg-white w-full max-w-xl rounded-3xl overflow-hidden shadow-2xl border border-purple-200 my-auto">
        {/* Top Royal Purple Header Banner (Matching your prototype header) */}
        <div className="relative bg-gradient-to-r from-[#5B21B6] via-[#6D28D9] to-[#7E22CE] px-6 sm:px-10 py-7 text-center text-white">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 p-2 rounded-full bg-white/15 hover:bg-white/25 text-white transition"
          >
            <X className="w-5 h-5" />
          </button>

          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {mode === 'signup' ? 'Create Your Account' : 'Welcome Back'}
          </h2>
          <p className="text-sm sm:text-base text-purple-100 mt-1.5 font-medium">
            Your safety and privacy matter.
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-9 space-y-5 max-h-[80vh] overflow-y-auto">
          {/* Status Alerts */}
          {errorMsg && (
            <div className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {mode === 'signup' && (
            <>
              {/* Row 1: Full Name & Username (2-column grid matching wireframe) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-[#3B0764] mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    className="w-full px-4 py-3 rounded-full bg-purple-50/40 border border-purple-200 text-[#2E1065] placeholder-purple-400 text-sm focus:outline-none focus:bg-white focus:border-[#6D28D9] focus:ring-2 focus:ring-purple-200 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#3B0764] mb-1.5">
                    Username
                  </label>
                  <input
                    type="text"
                    name="username"
                    required
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Choose username"
                    className="w-full px-4 py-3 rounded-full bg-purple-50/40 border border-purple-200 text-[#2E1065] placeholder-purple-400 text-sm focus:outline-none focus:bg-white focus:border-[#6D28D9] focus:ring-2 focus:ring-purple-200 transition"
                  />
                </div>
              </div>
            </>
          )}

          {/* Email Address */}
          <div>
            <label className="block text-sm font-bold text-[#3B0764] mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full px-4 py-3 rounded-full bg-purple-50/40 border border-purple-200 text-[#2E1065] placeholder-purple-400 text-sm focus:outline-none focus:bg-white focus:border-[#6D28D9] focus:ring-2 focus:ring-purple-200 transition"
            />
          </div>

          {mode === 'signup' && (
            <>
              {/* Gender & Age */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-[#3B0764] mb-1.5">
                    Gender
                  </label>
                  <select
                    name="gender"
                    required
                    value={formData.gender}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-full bg-purple-50/40 border border-purple-200 text-[#2E1065] text-sm focus:outline-none focus:bg-white focus:border-[#6D28D9] focus:ring-2 focus:ring-purple-200 transition cursor-pointer"
                  >
                    <option value="">Select gender</option>
                    <option value="female">Female</option>
                    <option value="male">Male</option>
                    <option value="prefer_not_to_say">Prefer not to say</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#3B0764] mb-1.5">
                    Age
                  </label>
                  <input
                    type="number"
                    name="age"
                    min="10"
                    max="110"
                    required
                    value={formData.age}
                    onChange={handleChange}
                    placeholder="Enter your age"
                    className="w-full px-4 py-3 rounded-full bg-purple-50/40 border border-purple-200 text-[#2E1065] placeholder-purple-400 text-sm focus:outline-none focus:bg-white focus:border-[#6D28D9] focus:ring-2 focus:ring-purple-200 transition"
                  />
                </div>
              </div>

              {/* Phone Number (Optional) & Preferred Language */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-[#3B0764] mb-1.5">
                    Phone Number <span className="font-normal text-purple-500">(Optional)</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    className="w-full px-4 py-3 rounded-full bg-purple-50/40 border border-purple-200 text-[#2E1065] placeholder-purple-400 text-sm focus:outline-none focus:bg-white focus:border-[#6D28D9] focus:ring-2 focus:ring-purple-200 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#3B0764] mb-1.5">
                    Preferred Language
                  </label>
                  <select
                    name="preferredLanguage"
                    value={formData.preferredLanguage}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-full bg-purple-50/40 border border-purple-200 text-[#2E1065] text-sm focus:outline-none focus:bg-white focus:border-[#6D28D9] focus:ring-2 focus:ring-purple-200 transition cursor-pointer"
                  >
                    <option value="en">English</option>
                    <option value="am">አማርኛ (Amharic)</option>
                    <option value="om">Afaan Oromo</option>
                    <option value="ti">ትግርኛ (Tigrinya)</option>
                  </select>
                </div>
              </div>
            </>
          )}

          {/* Password */}
          <div>
            <label className="block text-sm font-bold text-[#3B0764] mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                required
                value={formData.password}
                onChange={handleChange}
                placeholder={mode === 'signup' ? 'Create password' : 'Enter your password'}
                className="w-full px-4 py-3 pr-11 rounded-full bg-purple-50/40 border border-purple-200 text-[#2E1065] placeholder-purple-400 text-sm focus:outline-none focus:bg-white focus:border-[#6D28D9] focus:ring-2 focus:ring-purple-200 transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-purple-500 hover:text-purple-800"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Confirm Password (Signup Only) */}
          {mode === 'signup' && (
            <>
              <div>
                <label className="block text-sm font-bold text-[#3B0764] mb-1.5">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    required
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm password"
                    className="w-full px-4 py-3 pr-11 rounded-full bg-purple-50/40 border border-purple-200 text-[#2E1065] placeholder-purple-400 text-sm focus:outline-none focus:bg-white focus:border-[#6D28D9] focus:ring-2 focus:ring-purple-200 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-purple-500 hover:text-purple-800"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Terms and Privacy Policy Checkbox */}
              <label className="flex items-center gap-3 pt-1 cursor-pointer select-none">
                <input
                  type="checkbox"
                  name="agreedToTerms"
                  checked={formData.agreedToTerms}
                  onChange={handleChange}
                  className="w-5 h-5 rounded-full border-purple-300 text-[#6D28D9] focus:ring-purple-500 cursor-pointer"
                />
                <span className="text-sm text-[#3B0764]">
                  I agree to the{' '}
                  <span className="font-bold text-[#6D28D9] underline">
                    Terms and Privacy Policy
                  </span>
                  .
                </span>
              </label>
            </>
          )}

          {/* Primary Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#5B21B6] to-[#7E22CE] hover:from-[#4C1D95] hover:to-[#6B21A8] text-white font-extrabold text-base shadow-lg shadow-purple-900/20 transition flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <ShieldCheck className="w-5 h-5" />
            )}
            {mode === 'signup' ? 'Create Account' : 'Sign In'}
          </button>

          {/* Bottom Mode Switcher */}
          <p className="text-center text-sm text-[#3B0764] pt-1">
            {mode === 'signup' ? (
              <>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setErrorMsg('');
                    setSuccessMsg('');
                  }}
                  className="font-extrabold text-[#6D28D9] hover:underline"
                >
                  Sign In
                </button>
              </>
            ) : (
              <>
                Don&apos;t have an account yet?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('signup');
                    setErrorMsg('');
                    setSuccessMsg('');
                  }}
                  className="font-extrabold text-[#6D28D9] hover:underline"
                >
                  Create Account
                </button>
              </>
            )}
          </p>
        </form>
      </div>
    </div>
  );
}