import React from 'react';
import { useAuth } from '../components/AuthContext';
import { Navigate, Link } from 'react-router-dom';
import { ShieldCheck, Search, Zap, CheckCircle } from 'lucide-react';

export function Home() {
  const { user, setShowAuthModal } = useAuth();

  if (user) {
    return <Navigate to="/dashboard" />;
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4">
      <div className="bg-indigo-100 text-indigo-700 px-4 py-1 rounded-full text-sm font-semibold mb-6">
        AI-Powered Scheme Discovery
      </div>
      <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-6">
        Find Government Schemes <br className="hidden md:block" />
        <span className="text-indigo-600">You Are Eligible For</span>
      </h1>
      <p className="text-xl text-slate-600 max-w-2xl mb-10">
        GovMatch uses advanced AI to analyze your profile and recommend the best Indian government schemes, grants, and scholarships tailored just for you.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={() => setShowAuthModal(true)}
          className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-indigo-700 hover:shadow-xl transition-all flex items-center justify-center gap-2"
        >
          <ShieldCheck className="h-6 w-6" />
          Get Started
        </button>
        <Link
          to="/schemes"
          className="bg-white text-slate-700 border border-slate-300 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
        >
          <Search className="h-6 w-6" />
          Browse All Schemes
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 max-w-5xl w-full text-left">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
            <UserIcon className="h-6 w-6 text-blue-600" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">Create Profile</h3>
          <p className="text-slate-600">Enter your age, income, occupation, and category to build your citizen profile.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="bg-emerald-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
            <Zap className="h-6 w-6 text-emerald-600" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">AI Matching</h3>
          <p className="text-slate-600">Our Gemini AI engine instantly matches your profile against 40+ government schemes.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
            <CheckCircle className="h-6 w-6 text-purple-600" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">Apply Easily</h3>
          <p className="text-slate-600">Get direct links to official portals and clear eligibility explanations.</p>
        </div>
      </div>
    </div>
  );
}

function UserIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}
