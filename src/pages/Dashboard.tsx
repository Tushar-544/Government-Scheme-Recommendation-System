import React, { useEffect, useState } from 'react';
import { useAuth } from '../components/AuthContext';
import { getRecommendations, RecommendationResult } from '../services/geminiService';
import { schemesData } from '../data/schemes';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, AlertCircle, ExternalLink, ArrowRight, Loader2, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export function Dashboard() {
  const { profile, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [recommendations, setRecommendations] = useState<RecommendationResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!profile) return;
    
    // Check if profile is complete enough
    if (!profile.age || !profile.income || !profile.state) {
      return;
    }

    const fetchRecommendations = async () => {
      setLoading(true);
      setError('');
      try {
        const results = await getRecommendations(profile);
        setRecommendations(results);
      } catch (err) {
        setError('Failed to generate recommendations. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, [profile]);

  if (authLoading) {
    return <div className="flex justify-center items-center h-64"><Loader2 className="animate-spin h-8 w-8 text-indigo-600" /></div>;
  }

  if (!profile) return null;

  const isProfileIncomplete = !profile.age || !profile.income || !profile.state;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Welcome back, {profile.name}!</h1>
          <p className="text-slate-600 mt-1">Here is your personalized government scheme dashboard.</p>
        </div>
        <Link 
          to="/profile" 
          className="bg-white border border-slate-300 text-slate-700 px-4 py-2 rounded-lg font-medium hover:bg-slate-50 transition-colors"
        >
          Edit Profile
        </Link>
      </div>

      {isProfileIncomplete ? (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 flex items-start gap-4">
          <AlertCircle className="h-6 w-6 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-lg font-bold text-amber-900">Complete your profile</h3>
            <p className="text-amber-800 mt-1 mb-4">
              We need a few more details like your age, income, and state to accurately match you with government schemes.
            </p>
            <button 
              onClick={() => navigate('/profile')}
              className="bg-amber-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-amber-700 transition-colors"
            >
              Complete Profile Now
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-8 text-white relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="h-6 w-6 text-indigo-200" />
                <h2 className="text-2xl font-bold">AI Recommendations</h2>
              </div>
              <p className="text-indigo-100 max-w-2xl">
                Based on your profile (Age: {profile.age}, Income: ₹{profile.income?.toLocaleString()}, Category: {profile.category}), 
                our AI has matched you with the following schemes.
              </p>
            </div>
            {/* Decorative background */}
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl"></div>
          </div>

          <div className="p-6">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-12">
                <Loader2 className="animate-spin h-10 w-10 text-indigo-600 mb-4" />
                <p className="text-slate-500">Analyzing 40+ schemes to find your best matches...</p>
              </div>
            ) : error ? (
              <div className="text-center py-8 text-red-600">{error}</div>
            ) : recommendations.length > 0 ? (
              <div className="space-y-6">
                {recommendations.map((rec, index) => {
                  const scheme = schemesData.find(s => s.id === rec.schemeId);
                  if (!scheme) return null;
                  
                  return (
                    <motion.div 
                      key={rec.schemeId}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="border border-slate-200 rounded-xl p-5 hover:border-indigo-300 hover:shadow-md transition-all"
                    >
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="bg-indigo-100 text-indigo-800 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wide">
                              {scheme.category}
                            </span>
                            <span className="text-emerald-600 font-bold text-sm flex items-center gap-1">
                              <CheckCircle className="h-4 w-4" />
                              {rec.score}% Match
                            </span>
                          </div>
                          <h3 className="text-xl font-bold text-slate-900 mb-2">{scheme.name}</h3>
                          <p className="text-slate-600 text-sm mb-4 line-clamp-2">{scheme.description}</p>
                          
                          <div className="bg-slate-50 rounded-lg p-4 border border-slate-100 mb-4">
                            <h4 className="text-sm font-bold text-slate-900 mb-1 flex items-center gap-1">
                              <Sparkles className="h-4 w-4 text-indigo-500" />
                              Why this is recommended for you:
                            </h4>
                            <p className="text-slate-700 text-sm">{rec.reason}</p>
                          </div>
                        </div>
                        
                        <div className="flex flex-col gap-3 min-w-[200px]">
                          <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-sm">
                            <span className="block text-slate-500 mb-1">Benefits:</span>
                            <span className="font-medium text-slate-900">{scheme.benefits}</span>
                          </div>
                          <a 
                            href={scheme.applicationLink} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="bg-indigo-600 text-white px-4 py-2.5 rounded-lg font-medium hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
                          >
                            Apply Now
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-slate-500 mb-4">No matching schemes found for your current profile.</p>
                <Link to="/schemes" className="text-indigo-600 font-medium hover:underline flex items-center justify-center gap-1">
                  Browse all schemes manually <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
