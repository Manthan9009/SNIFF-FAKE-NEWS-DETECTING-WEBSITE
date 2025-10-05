import React from "react";
import { Link } from "react-router-dom";
import { CheckCircle, Mail, Phone, MapPin, Github, Twitter, Linkedin, Facebook } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeProvider";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { isDark } = useTheme();

  // Animation variants
  const footerVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const linkVariants = {
    hover: {
      scale: 1.05,
      transition: { duration: 0.2, ease: "easeOut" },
    },
  };

  return (
    <motion.footer
      className={`border-t transition-colors duration-300 ${
        isDark
          ? "bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 border-gray-600/50"
          : "bg-gradient-to-r from-gray-100 via-gray-50 to-gray-100 border-gray-200/50"
      }`}
      variants={footerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-7">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Company Info */}
          <div className="space-y-4">
            <Link
              to="/"
              className={`flex items-center space-x-2 transition-colors duration-300 no-underline ${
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
            <p className={`text-sm leading-relaxed ${
              isDark ? "text-gray-300" : "text-gray-600"
            }`}>
              AI-powered fact checking solution that helps you identify fake news and misinformation with 99.5% accuracy.
            </p>
            <div className="flex space-x-4">
              <motion.a
                href="#"
                className={`transition-colors duration-300 ${
                  isDark
                    ? "text-gray-400 hover:text-white"
                    : "text-gray-500 hover:text-gray-700"
                }`}
                variants={linkVariants}
                whileHover="hover"
              >
                <Facebook className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="#"
                className={`transition-colors duration-300 ${
                  isDark
                    ? "text-gray-400 hover:text-white"
                    : "text-gray-500 hover:text-gray-700"
                }`}
                variants={linkVariants}
                whileHover="hover"
              >
                <Twitter className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="#"
                className={`transition-colors duration-300 ${
                  isDark
                    ? "text-gray-400 hover:text-white"
                    : "text-gray-500 hover:text-gray-700"
                }`}
                variants={linkVariants}
                whileHover="hover"
              >
                <Linkedin className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="#"
                className={`transition-colors duration-300 ${
                  isDark
                    ? "text-gray-400 hover:text-white"
                    : "text-gray-500 hover:text-gray-700"
                }`}
                variants={linkVariants}
                whileHover="hover"
              >
                <Github className="w-5 h-5" />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className={`font-semibold text-lg ${
              isDark ? "text-white" : "text-gray-800"
            }`}>Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <motion.div variants={linkVariants} whileHover="hover">
                  <Link
                    to="/"
                    className={`transition-colors duration-300 text-sm no-underline ${
                      isDark
                        ? "text-gray-300 hover:text-white"
                        : "text-gray-600 hover:text-gray-800"
                    }`}
                    style={{ textDecoration: "none" }}
                  >
                    Home
                  </Link>
                </motion.div>
              </li>
              <li>
                <motion.div variants={linkVariants} whileHover="hover">
                  <Link
                    to="/checkbytitle"
                    className={`transition-colors duration-300 text-sm no-underline ${
                      isDark
                        ? "text-gray-300 hover:text-white"
                        : "text-gray-600 hover:text-gray-800"
                    }`}
                    style={{ textDecoration: "none" }}
                  >
                    Check News by Title
                  </Link>
                </motion.div>
              </li>
              <li>
                <motion.div variants={linkVariants} whileHover="hover">
                  <Link
                    to="/newsquiz"
                    className={`transition-colors duration-300 text-sm no-underline ${
                      isDark
                        ? "text-gray-300 hover:text-white"
                        : "text-gray-600 hover:text-gray-800"
                    }`}
                    style={{ textDecoration: "none" }}
                  >
                    News Quiz
                  </Link>
                </motion.div>
              </li>
              <li>
                <motion.div variants={linkVariants} whileHover="hover">
                  <Link
                    to="/aboutus"
                    className={`transition-colors duration-300 text-sm no-underline ${
                      isDark
                        ? "text-gray-300 hover:text-white"
                        : "text-gray-600 hover:text-gray-800"
                    }`}
                    style={{ textDecoration: "none" }}
                  >
                    About Us
                  </Link>
                </motion.div>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className={`font-semibold text-lg ${
              isDark ? "text-white" : "text-gray-800"
            }`}>Categories</h3>
            <ul className="space-y-2">
              <li>
                <motion.div variants={linkVariants} whileHover="hover">
                  <Link
                    to="/category/politics"
                    className={`transition-colors duration-300 text-sm no-underline ${
                      isDark
                        ? "text-gray-300 hover:text-white"
                        : "text-gray-600 hover:text-gray-800"
                    }`}
                    style={{ textDecoration: "none" }}
                  >
                    Politics
                  </Link>
                </motion.div>
              </li>
              <li>
                <motion.div variants={linkVariants} whileHover="hover">
                  <Link
                    to="/category/technology"
                    className={`transition-colors duration-300 text-sm no-underline ${
                      isDark
                        ? "text-gray-300 hover:text-white"
                        : "text-gray-600 hover:text-gray-800"
                    }`}
                    style={{ textDecoration: "none" }}
                  >
                    Technology
                  </Link>
                </motion.div>
              </li>
              <li>
                <motion.div variants={linkVariants} whileHover="hover">
                  <Link
                    to="/category/sports"
                    className={`transition-colors duration-300 text-sm no-underline ${
                      isDark
                        ? "text-gray-300 hover:text-white"
                        : "text-gray-600 hover:text-gray-800"
                    }`}
                    style={{ textDecoration: "none" }}
                  >
                    Sports
                  </Link>
                </motion.div>
              </li>
              <li>
                <motion.div variants={linkVariants} whileHover="hover">
                  <Link
                    to="/category/business"
                    className={`transition-colors duration-300 text-sm no-underline ${
                      isDark
                        ? "text-gray-300 hover:text-white"
                        : "text-gray-600 hover:text-gray-800"
                    }`}
                    style={{ textDecoration: "none" }}
                  >
                    Business
                  </Link>
                </motion.div>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className={`font-semibold text-lg ${
              isDark ? "text-white" : "text-gray-800"
            }`}>Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className={`w-4 h-4 ${
                  isDark ? "text-gray-400" : "text-gray-500"
                }`} />
                <span className={`text-sm ${
                  isDark ? "text-gray-300" : "text-gray-600"
                }`}>contact@sniff.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className={`w-4 h-4 ${
                  isDark ? "text-gray-400" : "text-gray-500"
                }`} />
                <span className={`text-sm ${
                  isDark ? "text-gray-300" : "text-gray-600"
                }`}>+91 94xxxxxxxx</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className={`w-4 h-4 ${
                  isDark ? "text-gray-400" : "text-gray-500"
                }`} />
                <span className={`text-sm ${
                  isDark ? "text-gray-300" : "text-gray-600"
                }`}>India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={`border-t mt-5 pt-5 transition-colors duration-300 ${
          isDark ? "border-gray-600/50" : "border-gray-200/50"
        }`}>
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className={`text-sm ${
              isDark ? "text-gray-400" : "text-gray-500"
            }`}>
              © {currentYear} Sniff. All rights reserved.
            </div>
            <div className="flex space-x-6">
              <motion.div variants={linkVariants} whileHover="hover">
                <Link
                  to="/privacypolicy"
                  className={`transition-colors duration-300 text-sm no-underline ${
                    isDark
                      ? "text-gray-400 hover:text-white"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                  style={{ textDecoration: "none" }}
                >
                  Privacy Policy
                </Link>
              </motion.div>
              <motion.div variants={linkVariants} whileHover="hover">
                <Link
                  to="/termsofservice"
                  className={`transition-colors duration-300 text-sm no-underline ${
                    isDark
                      ? "text-gray-400 hover:text-white"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                  style={{ textDecoration: "none" }}
                >
                  Terms of Service
                </Link>
              </motion.div>
              <motion.div variants={linkVariants} whileHover="hover">
                <Link
                  to="/support"
                  className={`transition-colors duration-300 text-sm no-underline ${
                    isDark
                      ? "text-gray-400 hover:text-white"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                  style={{ textDecoration: "none" }}
                >
                  Support
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
