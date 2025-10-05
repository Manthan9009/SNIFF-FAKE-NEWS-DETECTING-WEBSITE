import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, X, ChevronDown, Loader2, AlertCircle } from "lucide-react";
import { useTheme } from "../context/ThemeProvider";
import axios from "axios";

const CategorySearch = ({ onResults, onLoading, onError }) => {
  const { isDark } = useTheme();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [availableCategories, setAvailableCategories] = useState([]);

  // Available categories - matches the navbar categories
  const predefinedCategories = [
    { id: "all", name: "All Categories", count: 0 },
    { id: "sport", name: "Sport", count: 0 },
    { id: "world", name: "World", count: 0 },
    { id: "society", name: "Society", count: 0 },
    { id: "books", name: "Books", count: 0 },
    { id: "life", name: "Life", count: 0 },
    { id: "style", name: "Style", count: 0 },
    { id: "arts", name: "Arts", count: 0 },
    { id: "usnews", name: "US News", count: 0 },
    { id: "politics", name: "Politics", count: 0 },
    { id: "business", name: "Business", count: 0 },
    { id: "environment", name: "Environment", count: 0 },
    { id: "football", name: "Football", count: 0 },
  ];

  // Fetch all news to get category counts
  useEffect(() => {
    const fetchCategoryCounts = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:8000/api/news/live");
        const allNews = response.data;
        
        // Count news by category
        const categoryCounts = {};
        allNews.forEach(news => {
          const category = news.news_category?.toLowerCase() || 'undefined';
          categoryCounts[category] = (categoryCounts[category] || 0) + 1;
        });

        // Update categories with counts
        const updatedCategories = predefinedCategories.map(cat => ({
          ...cat,
          count: cat.id === 'all' ? allNews.length : (categoryCounts[cat.id] || 0)
        }));

        setAvailableCategories(updatedCategories);
      } catch (error) {
        console.error("Error fetching category counts:", error);
        setAvailableCategories(predefinedCategories);
      }
    };

    fetchCategoryCounts();
  }, []);

  // Search function
  const performSearch = async () => {
    if (!searchQuery.trim() && selectedCategory === "all") {
      // If no search query and all categories, fetch all news
      try {
        setIsSearching(true);
        onLoading(true);
        
        const response = await axios.get("http://127.0.0.1:8000/api/news/live");
        onResults(response.data);
        onError(null);
      } catch (error) {
        console.error("Error fetching all news:", error);
        onError("Failed to fetch news");
        onResults([]);
      } finally {
        setIsSearching(false);
        onLoading(false);
      }
      return;
    }

    try {
      setIsSearching(true);
      onLoading(true);
      onError(null);

      let results = [];

      if (selectedCategory !== "all") {
        // Fetch news by category
        const capitalizedCategory = selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1);
        const response = await axios.get(`http://127.0.0.1:8000/api/news/category/${capitalizedCategory}/`);
        results = response.data;
      } else {
        // Fetch all news
        const response = await axios.get("http://127.0.0.1:8000/api/news/live");
        results = response.data;
      }

      // Filter by search query if provided
      if (searchQuery.trim()) {
        results = results.filter(news => 
          news.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          news.news_category?.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }

      onResults(results);
    } catch (error) {
      console.error("Error performing search:", error);
      onError("Failed to search news");
      onResults([]);
    } finally {
      setIsSearching(false);
      onLoading(false);
    }
  };

  // Handle search input change
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  // Handle category change
  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
    setIsDropdownOpen(false);
  };

  // Handle search submit
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    performSearch();
  };

  // Clear search
  const clearSearch = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    // Trigger search with cleared values
    setTimeout(() => {
      performSearch();
    }, 100);
  };

  // Auto-search on category change
  useEffect(() => {
    if (selectedCategory !== "all") {
      performSearch();
    }
  }, [selectedCategory]);

  const selectedCategoryData = availableCategories.find(cat => cat.id === selectedCategory) || availableCategories[0];

  return (
    <div className={`backdrop-blur-sm border rounded-2xl p-6 shadow-2xl transition-colors duration-300 ${
      isDark
        ? "bg-gray-800/50 border-gray-600/50"
        : "bg-white/50 border-gray-200/50"
    }`}>
      {/* Search Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-blue-500/20 rounded-lg">
          <Search className="w-6 h-6 text-blue-400" />
        </div>
        <div>
          <h2 className={`text-xl font-bold transition-colors duration-300 ${
            isDark ? "text-white" : "text-gray-800"
          }`}>
            Category Search
          </h2>
          <p className={`text-sm transition-colors duration-300 ${
            isDark ? "text-gray-400" : "text-gray-600"
          }`}>
            Search news by category and keywords
          </p>
        </div>
      </div>

      {/* Search Form */}
      <form onSubmit={handleSearchSubmit} className="space-y-4">
        {/* Search Input */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className={`h-5 w-5 transition-colors duration-300 ${
              isDark ? "text-gray-400" : "text-gray-500"
            }`} />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="Search news by title or category..."
            className={`w-full pl-10 pr-10 py-3 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              isDark
                ? "bg-gray-700/50 border-gray-600 text-white placeholder-gray-400"
                : "bg-white/50 border-gray-300 text-gray-900 placeholder-gray-500"
            }`}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute inset-y-0 right-0 pr-3 flex items-center"
            >
              <X className={`h-5 w-5 transition-colors duration-300 ${
                isDark ? "text-gray-400 hover:text-gray-300" : "text-gray-500 hover:text-gray-700"
              }`} />
            </button>
          )}
        </div>

        {/* Category Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className={`w-full px-4 py-3 rounded-xl border transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent flex items-center justify-between ${
              isDark
                ? "bg-gray-700/50 border-gray-600 text-white"
                : "bg-white/50 border-gray-300 text-gray-900"
            }`}
          >
            <div className="flex items-center gap-3">
              <Filter className="h-5 w-5 text-blue-400" />
              <span>
                {selectedCategoryData?.name} 
                {selectedCategoryData?.count > 0 && (
                  <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
                    isDark ? "bg-gray-600 text-gray-300" : "bg-gray-200 text-gray-600"
                  }`}>
                    {selectedCategoryData.count}
                  </span>
                )}
              </span>
            </div>
            <ChevronDown className={`h-5 w-5 transition-transform duration-200 ${
              isDropdownOpen ? "rotate-180" : ""
            } ${isDark ? "text-gray-400" : "text-gray-500"}`} />
          </button>

          <AnimatePresence>
            {isDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`absolute z-50 w-full mt-2 backdrop-blur-sm border rounded-xl shadow-2xl overflow-hidden transition-colors duration-300 ${
                  isDark
                    ? "bg-gray-800/95 border-gray-600/50"
                    : "bg-white/95 border-gray-200/50"
                }`}
              >
                <div className="py-2 max-h-60 overflow-y-auto">
                  {availableCategories.map((category) => (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => handleCategoryChange(category.id)}
                      className={`w-full px-4 py-2 text-left transition-colors duration-200 flex items-center justify-between ${
                        selectedCategory === category.id
                          ? isDark
                            ? "bg-blue-600/20 text-blue-300"
                            : "bg-blue-100/50 text-blue-700"
                          : isDark
                          ? "text-gray-200 hover:text-white hover:bg-gray-700/50"
                          : "text-gray-700 hover:text-gray-900 hover:bg-gray-100/50"
                      }`}
                    >
                      <span>{category.name}</span>
                      {category.count > 0 && (
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          selectedCategory === category.id
                            ? isDark
                              ? "bg-blue-500/30 text-blue-200"
                              : "bg-blue-200/50 text-blue-600"
                            : isDark
                            ? "bg-gray-600 text-gray-300"
                            : "bg-gray-200 text-gray-600"
                        }`}>
                          {category.count}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <motion.button
            type="submit"
            disabled={isSearching}
            className="flex-1 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-400 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2"
            whileHover={{ scale: isSearching ? 1 : 1.02 }}
            whileTap={{ scale: isSearching ? 1 : 0.98 }}
          >
            {isSearching ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Searching...
              </>
            ) : (
              <>
                <Search className="w-5 h-5" />
                Search
              </>
            )}
          </motion.button>

          {(searchQuery || selectedCategory !== "all") && (
            <motion.button
              type="button"
              onClick={clearSearch}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                isDark
                  ? "bg-gray-700 hover:bg-gray-600 text-gray-300"
                  : "bg-gray-200 hover:bg-gray-300 text-gray-700"
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <X className="w-5 h-5" />
              Clear
            </motion.button>
          )}
        </div>
      </form>

      {/* Search Status */}
      {(searchQuery || selectedCategory !== "all") && (
        <div className={`mt-4 p-3 rounded-lg ${
          isDark ? "bg-gray-700/30" : "bg-gray-100/50"
        }`}>
          <p className={`text-sm ${
            isDark ? "text-gray-300" : "text-gray-600"
          }`}>
            {searchQuery && selectedCategory !== "all" 
              ? `Searching for "${searchQuery}" in ${selectedCategoryData?.name}`
              : searchQuery
              ? `Searching for "${searchQuery}" in all categories`
              : `Showing all news in ${selectedCategoryData?.name}`
            }
          </p>
        </div>
      )}
    </div>
  );
};

export default CategorySearch;
