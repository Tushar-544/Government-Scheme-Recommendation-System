import React, { useState } from 'react';
import { schemesData } from '../data/schemes';
import { Search, Filter, ExternalLink, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';

export function Schemes() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(schemesData.map(s => s.category)))];

  const filteredSchemes = schemesData.filter(scheme => {
    const matchesSearch = scheme.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          scheme.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || scheme.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Government Schemes Directory</h1>
        <p className="text-slate-600 mt-2">Browse and search through our comprehensive database of Indian government schemes.</p>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search schemes by name or keyword..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
          />
        </div>
        <div className="relative min-w-[200px]">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all appearance-none"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSchemes.map((scheme, index) => (
          <motion.div
            key={scheme.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col hover:shadow-md hover:border-indigo-300 transition-all"
          >
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <span className="bg-indigo-50 text-indigo-700 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wide">
                  {scheme.category}
                </span>
                <BookOpen className="h-5 w-5 text-slate-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2 leading-tight">{scheme.name}</h3>
              <p className="text-slate-600 text-sm mb-4 line-clamp-3 flex-1">{scheme.description}</p>
              
              <div className="space-y-3 text-sm border-t border-slate-100 pt-4 mt-auto">
                <div>
                  <span className="text-slate-500 block text-xs uppercase font-semibold">Eligibility</span>
                  <span className="text-slate-800 line-clamp-2">{scheme.eligibilityCriteria}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-xs uppercase font-semibold">Benefits</span>
                  <span className="text-slate-800 font-medium">{scheme.benefits}</span>
                </div>
              </div>
            </div>
            <div className="bg-slate-50 p-4 border-t border-slate-200">
              <a
                href={scheme.applicationLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 text-indigo-600 font-medium hover:text-indigo-800 transition-colors"
              >
                View Official Portal
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
      
      {filteredSchemes.length === 0 && (
        <div className="text-center py-20 bg-white rounded-2xl border border-slate-200">
          <Search className="h-12 w-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-slate-900 mb-2">No schemes found</h3>
          <p className="text-slate-500">Try adjusting your search or filter criteria.</p>
        </div>
      )}
    </div>
  );
}
