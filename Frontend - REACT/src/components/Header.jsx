import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthProvider";
import { LogOut, Menu, X, User, CheckCircle, Compass, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { useTheme } from "../context/ThemeProvider";
import ThemeToggle from "./ThemeToggle";
import SnowToggle from "./SnowToggle";

const Header = () => {
  const { isLoggedIn, setLoggedIn, username, setUsername } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isDark } = useTheme();

  const handleLogout = async () => {
    // Clear tokens and state FIRST (immediate logout)
    ["accessToken", "refreshToken"].forEach((token) =>
      localStorage.removeItem(token)
    );
    setLoggedIn(false);
    setUsername("");

    try {
      const refreshToken = localStorage.getItem("refreshToken");
      
      // Try to call logout API but don't wait for it
      if (refreshToken) {
        axios.post(
          "http://127.0.0.1:8000/api/user/logout/",
          { refresh: refreshToken },
          { 
            headers: { Authorization: `Bearer ${localStorage.getItem("accessToken")}` },
            timeout: 3000 
          }
        ).catch((error) => {
          // Silently handle API errors (401 is expected)
          console.log("Logout API completed (errors are normal):", error.response?.status);
        });
      }
    } catch (error) {
      console.log("Logout API error (this is normal):", error.message);
    }

    // Navigate immediately
    navigate("/", { replace: true });
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const UserAvatar = ({ name }) => (
    <motion.div
      className="w-8 h-8 bg-gradient-to-br from-gray-600 to-gray-800 rounded-full flex items-center justify-center text-white font-semibold text-sm shadow-lg"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      {name?.charAt(0)?.toUpperCase() || "U"}
    </motion.div>
  );

  // Animation variants (keeping existing ones)
  const headerVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const logoVariants = {
    hover: { scale: 1.05, transition: { duration: 0.3, ease: "easeOut" } },
  };

  const buttonVariants = {
    hover: { scale: 1.05, transition: { duration: 0.3, ease: "easeOut" } },
    tap: { scale: 0.95 },
  };

  const mobileMenuVariants = {
    hidden: { opacity: 0, height: 0, transition: { duration: 0.3, ease: "easeInOut" } },
    visible: { opacity: 1, height: "auto", transition: { duration: 0.3, ease: "easeOut" } },
  };

  const staggerContainer = {
    visible: { transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.4, ease: "easeOut" } },
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 shadow-xl border-b transition-colors duration-300 ${
        isDark
          ? "bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 border-gray-600/50"
          : "bg-gradient-to-r from-white via-gray-50 to-white border-gray-200/50"
      }`}
      variants={headerVariants}
      initial="hidden"
      animate="visible"
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div variants={logoVariants} whileHover="hover" whileTap={{ scale: 0.98 }}>
            <Link
              to="/"
              className={`flex items-center space-x-3 transition-colors duration-300 no-underline ${
                isDark
                  ? "text-white hover:text-gray-200"
                  : "text-gray-800 hover:text-gray-600"
              }`}
              style={{ textDecoration: "none" }}
            >
              <CheckCircle className={`w-8 h-8 ${
                isDark ? "text-gray-300" : "text-gray-600"
              }`} />
              <span className={`text-xl font-bold bg-clip-text text-transparent ${
                isDark
                  ? "bg-gradient-to-r from-white to-gray-200"
                  : "bg-gradient-to-r from-gray-800 to-gray-600"
              }`}>
                Sniff
              </span>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {isLoggedIn ? (
              <motion.div
                className="flex items-center space-x-4"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
              >
                {/* Explore App Button */}
                <motion.div variants={itemVariants}>
                  <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                    <Link
                      to="/home"
                      className="flex items-center justify-center space-x-2 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-6 py-2 rounded-xl transition-all duration-300 h-10 w-30 font-medium shadow-lg hover:shadow-xl no-underline"
                      style={{ textDecoration: "none" }}
                    >
                      <Compass className="w-4 h-4" />
                      <span>Explore</span>
                    </Link>
                  </motion.div>
                </motion.div>


                {/* Logout Button */}
                <motion.div variants={itemVariants}>
                  <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                    <button
                      onClick={handleLogout}
                      className="flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-xl transition-all duration-300 h-10 w-30 font-medium shadow-lg hover:shadow-xl"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Logout</span>
                    </button>
                  </motion.div>
                </motion.div>

                {/* Username Display */}
                <motion.div className="flex items-center space-x-2" variants={itemVariants}>
                  <UserAvatar name={username} />
                  <span className={`text-sm font-medium ${
                    isDark ? "text-gray-100" : "text-gray-700"
                  }`}>{username}</span>
                </motion.div>

                {/* Theme Toggle */}
                <motion.div variants={itemVariants}>
                  <ThemeToggle />
                </motion.div>

                {/* Snow Toggle */}
                <motion.div variants={itemVariants}>
                  <SnowToggle />
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                className="flex items-center space-x-3"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
              >
                <motion.div variants={itemVariants}>
                  <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                    <Link
                      to="/login"
                      className={`flex items-center justify-center border px-5 py-2 rounded-xl transition-all duration-300 h-10 w-24 font-medium shadow-lg hover:shadow-xl backdrop-blur-sm no-underline ${
                        isDark
                          ? "text-gray-100 hover:text-white border-gray-400/50 hover:border-gray-300 bg-gray-600/40 hover:bg-gray-500/60"
                          : "text-gray-700 hover:text-gray-900 border-gray-300/50 hover:border-gray-400 bg-gray-200/40 hover:bg-gray-300/60"
                      }`}
                      style={{ textDecoration: "none" }}
                    >
                      Login
                    </Link>
                  </motion.div>
                </motion.div>
                                  <motion.div variants={itemVariants}>
                    <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                      <Link
                        to="/register"
                        className="flex items-center justify-center bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-5 py-2 rounded-xl shadow-lg hover:shadow-xl border border-blue-500/50 hover:border-blue-400 transition-all duration-300 h-10 w-24 font-medium backdrop-blur-sm no-underline"
                        style={{ textDecoration: "none" }}
                      >
                        Register
                      </Link>
                    </motion.div>
                  </motion.div>

                  {/* Theme Toggle */}
                  <motion.div variants={itemVariants}>
                    <ThemeToggle />
                  </motion.div>

                  {/* Snow Toggle */}
                  <motion.div variants={itemVariants}>
                    <SnowToggle />
                  </motion.div>
                </motion.div>
              )}
            </div>

          {/* Mobile menu button */}
          <motion.button
            onClick={toggleMenu}
            className={`md:hidden p-2 rounded-xl transition-colors duration-300 w-10 h-10 flex items-center justify-center shadow-lg ${
              isDark
                ? "text-gray-200 hover:text-white hover:bg-gray-600/50"
                : "text-gray-700 hover:text-gray-900 hover:bg-gray-200/50"
            }`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <AnimatePresence mode="wait">
              {isMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 180 }}
                  exit={{ rotate: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <X className="w-6 h-6" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 180 }}
                  animate={{ rotate: 0 }}
                  exit={{ rotate: 180 }}
                  transition={{ duration: 0.3 }}
                >
                  <Menu className="w-6 h-6" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              className={`md:hidden backdrop-blur-md rounded-xl mt-2 p-4 overflow-hidden border shadow-2xl transition-colors duration-300 ${
                isDark
                  ? "bg-gray-700/90 border-gray-500/50"
                  : "bg-white/90 border-gray-200/50"
              }`}
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
            >
              {isLoggedIn ? (
                <div className="space-y-4">
                  {/* Mobile Explore App Button */}
                  <Link
                    to="/home"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-center space-x-2 w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-6 py-2 rounded-xl transition-all duration-300 h-10 font-medium shadow-lg no-underline"
                    style={{ textDecoration: "none" }}
                  >
                    <Compass className="w-4 h-4" />
                    <span>Explore App</span>
                  </Link>

                  {/* Mobile Category Search Button */}
                  <Link
                    to="/categorysearch"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-center space-x-2 w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white px-6 py-2 rounded-xl transition-all duration-300 h-10 font-medium shadow-lg no-underline"
                    style={{ textDecoration: "none" }}
                  >
                    <Search className="w-4 h-4" />
                    <span>Category Search</span>
                  </Link>

                  {/* Mobile Logout Button */}
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsMenuOpen(false);
                    }}
                    className="flex items-center justify-center space-x-2 w-full bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-xl transition-all duration-300 h-10 font-medium shadow-lg"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>

                  {/* Mobile Username Display */}
                  <div className="flex items-center justify-center space-x-3 p-2">
                    <UserAvatar name={username} />
                    <span className={`text-sm font-medium ${
                      isDark ? "text-gray-100" : "text-gray-700"
                    }`}>{username}</span>
                  </div>

                  {/* Mobile Theme Toggle */}
                  <div className="pt-2 border-t border-gray-600/30 dark:border-gray-300/30">
                    <div className="flex items-center justify-between px-3 py-2">
                      <span className={`text-sm font-medium ${
                        isDark ? "text-gray-200" : "text-gray-700"
                      }`}>
                        Theme
                      </span>
                      <ThemeToggle />
                    </div>
                  </div>

                  {/* Mobile Snow Toggle */}
                  <div className="pt-2 border-t border-gray-600/30 dark:border-gray-300/30">
                    <div className="flex items-center justify-between px-3 py-2">
                      <span className={`text-sm font-medium ${
                        isDark ? "text-gray-200" : "text-gray-700"
                      }`}>
                        Snow
                      </span>
                      <SnowToggle />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {/* Mobile Login Button */}
                  <Link
                    to="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center justify-center border px-5 py-2 rounded-xl transition-all duration-300 w-full h-10 font-medium shadow-lg hover:shadow-xl backdrop-blur-sm no-underline ${
                      isDark
                        ? "text-gray-100 hover:text-white border-gray-400/50 hover:border-gray-300 bg-gray-600/50 hover:bg-gray-500/70"
                        : "text-gray-700 hover:text-gray-900 border-gray-300/50 hover:border-gray-400 bg-gray-200/50 hover:bg-gray-300/70"
                    }`}
                    style={{ textDecoration: "none" }}
                  >
                    <User className="w-4 h-4 mr-2" />
                    <span>Login</span>
                  </Link>

                  {/* Mobile Register Button */}
                  <Link
                    to="/register"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-center bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-5 py-2 rounded-xl border border-blue-500/50 hover:border-blue-400 transition-all duration-300 w-full h-10 font-medium shadow-lg hover:shadow-xl backdrop-blur-sm no-underline"
                    style={{ textDecoration: "none" }}
                  >
                    <span>Register</span>
                  </Link>

                  {/* Mobile Theme Toggle */}
                  <div className="pt-2 border-t border-gray-600/30 dark:border-gray-300/30">
                    <div className="flex items-center justify-between px-3 py-2">
                      <span className={`text-sm font-medium ${
                        isDark ? "text-gray-200" : "text-gray-700"
                      }`}>
                        Theme
                      </span>
                      <ThemeToggle />
                    </div>
                  </div>

                  {/* Mobile Snow Toggle */}
                  <div className="pt-2 border-t border-gray-600/30 dark:border-gray-300/30">
                    <div className="flex items-center justify-between px-3 py-2">
                      <span className={`text-sm font-medium ${
                        isDark ? "text-gray-200" : "text-gray-700"
                      }`}>
                        Snow
                      </span>
                      <SnowToggle />
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
};

export default Header;
