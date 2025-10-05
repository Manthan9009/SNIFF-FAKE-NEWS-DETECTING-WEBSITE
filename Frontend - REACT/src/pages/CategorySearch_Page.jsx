import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Globe, Clock, CheckCircle, X, Loader2, Search, Filter } from "lucide-react";
import Navbar from "@/components/Navbar";
import CategorySearch from "@/components/CategorySearch";
import Footer from "@/components/Footer";
import { useTheme } from "../context/ThemeProvider";

const CategorySearch_Page = () => {
  const { isDark } = useTheme();
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasSearched, setHasSearched] = useState(false);
  
  const NEWS_PER_PAGE = 12;

  // Set document title
  useEffect(() => {
    document.title = "Sniff | Category Search";
  }, []);

  // Format date function
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Handle search results
  const handleSearchResults = (results) => {
    setSearchResults(results);
    setCurrentPage(1);
    setHasSearched(true);
  };

  // Handle loading state
  const handleLoading = (isLoading) => {
    setLoading(isLoading);
  };

  // Handle error state
  const handleError = (errorMessage) => {
    setError(errorMessage);
  };

  // Pagination functions
  const totalPages = Math.ceil(searchResults.length / NEWS_PER_PAGE);
  const startIndex = (currentPage - 1) * NEWS_PER_PAGE;
  const endIndex = startIndex + NEWS_PER_PAGE;
  const currentPageResults = searchResults.slice(startIndex, endIndex);

  const goToPage = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const goToPrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  // News Card Component
  const NewsCard = ({ news, index }) => (
    <motion.div
      className={`backdrop-blur-sm border rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 hover:shadow-3xl group ${
        isDark
          ? "bg-gray-800/50 border-gray-600/50 hover:border-gray-500/70"
          : "bg-white/50 border-gray-200/50 hover:border-gray-300/70"
      }`}
      variants={fadeInUp}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      <div className="p-6">
        {/* News Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors duration-300 ${
              isDark
                ? "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                : "bg-blue-100/70 text-blue-700 border border-blue-200"
            }`}>
              {news.news_category || "General"}
            </div>
          </div>
          
          <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium transition-colors duration-300 ${
            news.prediction === true
              ? isDark
                ? "bg-green-500/20 text-green-300 border border-green-500/30"
                : "bg-green-100/70 text-green-700 border border-green-200"
              : isDark
              ? "bg-red-500/20 text-red-300 border border-red-500/30"
              : "bg-red-100/70 text-red-700 border border-red-200"
          }`}>
            {news.prediction === true ? (
              <>
                <CheckCircle className="w-3 h-3" />
                Real
              </>
            ) : (
              <>
                <X className="w-3 h-3" />
                Fake
              </>
            )}
          </div>
        </div>

        {/* News Title */}
        <h3 className={`text-lg font-bold mb-4 line-clamp-3 group-hover:text-blue-400 transition-colors duration-300 ${
          isDark ? "text-white" : "text-gray-800"
        }`}>
          {news.title}
        </h3>

        {/* News Meta */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2">
            <Calendar className={`w-4 h-4 ${
              isDark ? "text-gray-400" : "text-gray-500"
            }`} />
            <span className={`text-sm ${
              isDark ? "text-gray-400" : "text-gray-500"
            }`}>
              {formatDate(news.publication_date)}
            </span>
          </div>
          
          {news.section_name && (
            <div className="flex items-center gap-2">
              <Globe className={`w-4 h-4 ${
                isDark ? "text-gray-400" : "text-gray-500"
              }`} />
              <span className={`text-sm ${
                isDark ? "text-gray-400" : "text-gray-500"
              }`}>
                {news.section_name}
              </span>
            </div>
          )}
        </div>

        {/* Read More Link */}
        {news.web_url && (
          <a
            href={news.web_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-300 text-sm font-medium hover:underline transition-colors"
          >
            Read More →
          </a>
        )}
      </div>
    </motion.div>
  );

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark
        ? "bg-gradient-to-br from-gray-800 via-gray-700 to-gray-800"
        : "bg-gradient-to-br from-gray-100 via-gray-50 to-gray-100"
    }`}>
      {/* Fixed Background */}
      <div className={`fixed inset-0 -z-50 transition-colors duration-300 ${
        isDark
          ? "bg-gradient-to-br from-gray-800 via-gray-700 to-gray-800"
          : "bg-gradient-to-br from-gray-100 via-gray-50 to-gray-100"
      }`}></div>
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_30%_20%,_rgba(59,130,246,0.08),_transparent_50%)] -z-40"></div>
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_70%_80%,_rgba(168,85,247,0.08),_transparent_50%)] -z-30"></div>
      
      <Navbar />
      
      {/* Main Content */}
      <div className="pt-24 pb-12">
        {/* Hero Section */}
        <motion.div 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12"
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
        >
          <div className="text-center mb-8">
            <h1 className={`text-4xl md:text-5xl font-bold bg-clip-text text-transparent mb-4 transition-colors duration-300 ${
              isDark
                ? "bg-gradient-to-r from-white via-gray-100 to-gray-200"
                : "bg-gradient-to-r from-gray-800 via-gray-700 to-gray-600"
            }`}>
              Category Search
            </h1>
            <p className={`text-xl mb-6 transition-colors duration-300 ${
              isDark ? "text-gray-200" : "text-gray-700"
            }`}>
              Find news by category and search through all available articles
            </p>
          </div>

          {/* Category Search Component */}
          <CategorySearch
            onResults={handleSearchResults}
            onLoading={handleLoading}
            onError={handleError}
          />
        </motion.div>

        {/* Results Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Loading State */}
          {loading && (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <Loader2 className="animate-spin h-16 w-16 text-blue-400 mx-auto mb-4" />
                <p className={`text-lg ${
                  isDark ? "text-gray-200" : "text-gray-700"
                }`}>Searching news...</p>
              </div>
            </div>
          )}

          {/* Error State */}
          {error && !loading && (
            <div className="flex items-center justify-center py-12">
              <div className="text-center max-w-md mx-auto p-6">
                <div className="bg-red-500/20 border border-red-500/50 text-red-300 px-6 py-4 rounded-xl mb-6">
                  <h3 className="font-bold mb-2 flex items-center gap-2">
                    <X className="w-5 h-5" />
                    Search Error
                  </h3>
                  <p>{error}</p>
                </div>
              </div>
            </div>
          )}

          {/* Results */}
          {!loading && !error && hasSearched && (
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              {/* Results Header */}
              <motion.div 
                className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8"
                variants={fadeInUp}
              >
                <h2 className={`text-2xl font-bold transition-colors duration-300 ${
                  isDark ? "text-white" : "text-gray-800"
                }`}>
                  Search Results
                </h2>
                <div className={`text-sm mt-2 sm:mt-0 transition-colors duration-300 ${
                  isDark ? "text-gray-400" : "text-gray-600"
                }`}>
                  {searchResults.length > 0 ? (
                    <>
                      Page {currentPage} of {totalPages} • Showing {currentPageResults.length} of {searchResults.length} articles
                    </>
                  ) : (
                    "No articles found"
                  )}
                </div>
              </motion.div>

              {/* Results Grid */}
              {currentPageResults.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    {currentPageResults.map((news, index) => (
                      <NewsCard
                        key={`search-result-${startIndex + index}`}
                        news={news}
                        index={startIndex + index}
                      />
                    ))}
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <motion.div 
                      className="flex justify-center items-center space-x-2"
                      variants={fadeInUp}
                    >
                      {/* Previous Button */}
                      <motion.button
                        onClick={goToPrevPage}
                        disabled={currentPage === 1}
                        className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                          currentPage === 1
                            ? "opacity-50 cursor-not-allowed"
                            : "hover:scale-105"
                        } ${
                          isDark
                            ? "bg-gray-700 text-gray-300 hover:bg-gray-600 disabled:bg-gray-800"
                            : "bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:bg-gray-100"
                        }`}
                        whileHover={currentPage > 1 ? { scale: 1.05 } : {}}
                        whileTap={currentPage > 1 ? { scale: 0.95 } : {}}
                      >
                        Previous
                      </motion.button>

                      {/* Page Numbers */}
                      <div className="flex items-center space-x-1">
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                          if (
                            page === 1 ||
                            page === totalPages ||
                            (page >= currentPage - 1 && page <= currentPage + 1)
                          ) {
                            return (
                              <motion.button
                                key={page}
                                onClick={() => goToPage(page)}
                                className={`px-3 py-2 rounded-lg font-medium transition-all duration-200 ${
                                  page === currentPage
                                    ? "bg-blue-500 text-white"
                                    : isDark
                                    ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
                                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                                }`}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                              >
                                {page}
                              </motion.button>
                            );
                          } else if (
                            page === currentPage - 2 ||
                            page === currentPage + 2
                          ) {
                            return (
                              <span
                                key={page}
                                className={`px-2 py-2 ${
                                  isDark ? "text-gray-500" : "text-gray-400"
                                }`}
                              >
                                ...
                              </span>
                            );
                          }
                          return null;
                        })}
                      </div>

                      {/* Next Button */}
                      <motion.button
                        onClick={goToNextPage}
                        disabled={currentPage === totalPages}
                        className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                          currentPage === totalPages
                            ? "opacity-50 cursor-not-allowed"
                            : "hover:scale-105"
                        } ${
                          isDark
                            ? "bg-gray-700 text-gray-300 hover:bg-gray-600 disabled:bg-gray-800"
                            : "bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:bg-gray-100"
                        }`}
                        whileHover={currentPage < totalPages ? { scale: 1.05 } : {}}
                        whileTap={currentPage < totalPages ? { scale: 0.95 } : {}}
                      >
                        Next
                      </motion.button>
                    </motion.div>
                  )}
                </>
              ) : (
                <motion.div 
                  className="text-center py-12"
                  variants={fadeInUp}
                >
                  <div className="text-6xl mb-6">🔍</div>
                  <h3 className={`text-xl font-bold mb-4 transition-colors duration-300 ${
                    isDark ? "text-white" : "text-gray-800"
                  }`}>No Results Found</h3>
                  <p className={`mb-6 transition-colors duration-300 ${
                    isDark ? "text-gray-300" : "text-gray-600"
                  }`}>
                    Try adjusting your search terms or selecting a different category.
                  </p>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Welcome State */}
          {!hasSearched && !loading && (
            <motion.div 
              className="text-center py-12"
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
            >
              <div className="text-6xl mb-6">📰</div>
              <h3 className={`text-xl font-bold mb-4 transition-colors duration-300 ${
                isDark ? "text-white" : "text-gray-800"
              }`}>Ready to Search</h3>
              <p className={`mb-6 transition-colors duration-300 ${
                isDark ? "text-gray-300" : "text-gray-600"
              }`}>
                Use the search form above to find news by category or keywords.
              </p>
            </motion.div>
                    )}
        </div>
      </div>
      
      {/* Footer */}
      <Footer />
    </div>
  );
};
 
 export default CategorySearch_Page;
