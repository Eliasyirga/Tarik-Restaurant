import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthContext } from '../../../context/AuthContext';
import { ROUTES } from '../../../constants/routes';
import { Utensils, User, Mail, Lock, ArrowRight, AlertCircle } from 'lucide-react';

const RegisterPage = () => {
  const { register } = useAuthContext();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ fullName: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');

    if (formData.password.length < 6) {
      setErrorMessage('Password must be at least 6 characters long.');
      setLoading(false);
      return;
    }

    try {
      await register(formData);
      navigate(ROUTES.ADMIN.DASHBOARD, { replace: true });
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed. Please verify your details.';
      setErrorMessage(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-8">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#DCFCE7] border border-[#166534]/20 mb-4">
          <Utensils className="w-6 h-6 text-[#14532D]" />
        </div>
        <h2 className="text-2xl font-bold text-[#14532D] font-serif tracking-tight">
          Create your account
        </h2>
        <p className="text-sm text-[#5F6B63] mt-1">
          Start building your restaurant digital menu today
        </p>
      </div>

      {/* Error Alert */}
      {errorMessage && (
        <div className="mb-5 p-3.5 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-red-500" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Full Name */}
        <div>
          <label className="block text-sm font-semibold text-[#17201A] mb-1.5" htmlFor="reg-fullName">
            Full Name
          </label>
          <div className="relative">
            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5F6B63]" />
            <input
              id="reg-fullName"
              name="fullName"
              type="text"
              required
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Your full name"
              className="w-full pl-10 pr-4 py-2.5 bg-[#FAFAF7] border border-slate-300 rounded-xl text-[#17201A] text-sm
                focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14532D]/30 focus:border-[#14532D] transition"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-semibold text-[#17201A] mb-1.5" htmlFor="reg-email">
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5F6B63]" />
            <input
              id="reg-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="admin@restaurant.com"
              className="w-full pl-10 pr-4 py-2.5 bg-[#FAFAF7] border border-slate-300 rounded-xl text-[#17201A] text-sm
                focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14532D]/30 focus:border-[#14532D] transition"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-semibold text-[#17201A] mb-1.5" htmlFor="reg-password">
            Password
            <span className="ml-1.5 text-[10px] font-normal text-[#5F6B63]">(minimum 6 characters)</span>
          </label>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5F6B63]" />
            <input
              id="reg-password"
              name="password"
              type="password"
              required
              minLength={6}
              autoComplete="new-password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full pl-10 pr-4 py-2.5 bg-[#FAFAF7] border border-slate-300 rounded-xl text-[#17201A] text-sm
                focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14532D]/30 focus:border-[#14532D] transition"
            />
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full mt-1 py-3 px-4 bg-[#14532D] hover:bg-[#0B3B24] active:bg-[#0B3B24] text-white font-semibold text-sm rounded-xl shadow-sm transition duration-150 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              <span>Creating account...</span>
            </>
          ) : (
            <>
              <span>Register Restaurant Account</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      {/* Footer Link */}
      <div className="mt-7 pt-6 border-t border-slate-100 text-center text-sm text-[#5F6B63]">
        Already have an account?{' '}
        <Link to={ROUTES.LOGIN} className="font-semibold text-[#14532D] hover:text-[#0B3B24] hover:underline transition">
          Sign In
        </Link>
      </div>
    </div>
  );
};

export default RegisterPage;
