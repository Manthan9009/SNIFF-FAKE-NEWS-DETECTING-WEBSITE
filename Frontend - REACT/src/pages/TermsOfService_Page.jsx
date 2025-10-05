import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { FileText, Shield, Users, Globe, Calendar, Mail, AlertTriangle, CheckCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useTheme } from "../context/ThemeProvider";

const TermsOfService_Page = () => {
  const { isDark } = useTheme();

  // Set document title
  useEffect(() => {
    document.title = "Sniff | Terms of Service";
  }, []);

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

  const sections = [
    {
      icon: Users,
      title: "Acceptance of Terms",
      content: [
        "By accessing and using Sniff services, you accept and agree to be bound by these terms",
        "If you disagree with any part of these terms, you may not access our services",
        "These terms apply to all visitors, users, and others who access or use our services",
        "We reserve the right to modify these terms at any time with notice to users"
      ]
    },
    {
      icon: Shield,
      title: "Use License",
      content: [
        "Permission is granted to temporarily use Sniff for personal, non-commercial use",
        "You may not modify, copy, distribute, transmit, display, perform, reproduce, publish, license, create derivative works from, transfer, or sell any information obtained from our services",
        "This license shall automatically terminate if you violate any of these restrictions",
        "Upon termination, you must destroy any downloaded materials in your possession"
      ]
    },
    {
      icon: AlertTriangle,
      title: "User Responsibilities",
      content: [
        "You are responsible for maintaining the confidentiality of your account",
        "You must not use our services for any unlawful purpose or to solicit others to perform unlawful acts",
        "You must not transmit any viruses, malware, or other malicious code",
        "You must not attempt to gain unauthorized access to our systems or other users' accounts"
      ]
    },
    {
      icon: Globe,
      title: "Service Availability",
      content: [
        "We strive to maintain high service availability but do not guarantee uninterrupted access",
        "We may temporarily suspend services for maintenance, updates, or technical issues",
        "We are not liable for any damages resulting from service interruptions",
        "We reserve the right to modify or discontinue services with reasonable notice"
      ]
    },
    {
      icon: FileText,
      title: "Content and Accuracy",
      content: [
        "Our AI models provide analysis based on available data and algorithms",
        "Results are for informational purposes and should not be considered as professional advice",
        "We do not guarantee the accuracy, completeness, or reliability of any content",
        "Users should verify information independently before making important decisions"
      ]
    },
    {
      icon: CheckCircle,
      title: "Intellectual Property",
      content: [
        "All content, features, and functionality are owned by Sniff and protected by copyright laws",
        "Our trademarks and trade dress may not be used without prior written permission",
        "You retain ownership of content you submit, but grant us license to use it",
        "We respect intellectual property rights and expect users to do the same"
      ]
    }
  ];

  const lastUpdated = "August 22, 2024";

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
      
      <Header />
      
      {/* Main Content */}
      <div className="pt-24 pb-12">
        {/* Hero Section */}
        <motion.div 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16"
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
        >
          <div className="text-center">
            <h1 className={`text-4xl md:text-5xl lg:text-6xl font-bold bg-clip-text text-transparent mb-6 transition-colors duration-300 ${
              isDark
                ? "bg-gradient-to-r from-white via-gray-100 to-gray-200"
                : "bg-gradient-to-r from-gray-800 via-gray-700 to-gray-600"
            }`}>
              Terms of Service
            </h1>
            <p className={`text-xl md:text-2xl mb-8 max-w-4xl mx-auto transition-colors duration-300 ${
              isDark ? "text-gray-300" : "text-gray-600"
            }`}>
              These terms and conditions govern your use of Sniff's fake news detection services. 
              Please read them carefully before using our platform.
            </p>
            <div className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-colors duration-300 ${
              isDark
                ? "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                : "bg-blue-100/70 text-blue-700 border border-blue-200"
            }`}>
              <Calendar className="w-5 h-5" />
              <span>Last updated: {lastUpdated}</span>
            </div>
          </div>
        </motion.div>

        {/* Introduction */}
        <motion.section 
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-16"
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
        >
          <div className={`backdrop-blur-sm border rounded-2xl p-8 shadow-2xl transition-colors duration-300 ${
            isDark
              ? "bg-gray-800/50 border-gray-600/50"
              : "bg-white/50 border-gray-200/50"
          }`}>
            <h2 className={`text-2xl font-bold mb-4 transition-colors duration-300 ${
              isDark ? "text-white" : "text-gray-800"
            }`}>
              Agreement to Terms
            </h2>
            <p className={`mb-4 transition-colors duration-300 ${
              isDark ? "text-gray-300" : "text-gray-600"
            }`}>
              These Terms of Service ("Terms") constitute a legally binding agreement between you and Sniff 
              regarding your use of our fake news detection services, including our website, mobile applications, 
              and any related services.
            </p>
            <p className={`transition-colors duration-300 ${
              isDark ? "text-gray-300" : "text-gray-600"
            }`}>
              By accessing or using our services, you acknowledge that you have read, understood, and agree 
              to be bound by these Terms. If you do not agree to these Terms, you must not use our services.
            </p>
          </div>
        </motion.section>

        {/* Terms Sections */}
        <motion.section 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {sections.map((section, index) => (
              <motion.div
                key={index}
                className={`p-6 rounded-2xl backdrop-blur-sm border shadow-2xl transition-colors duration-300 ${
                  isDark
                    ? "bg-gray-800/50 border-gray-600/50"
                    : "bg-white/50 border-gray-200/50"
                }`}
                variants={fadeInUp}
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 transition-colors duration-300 ${
                  isDark ? "bg-blue-500/20" : "bg-blue-100/70"
                }`}>
                  <section.icon className={`w-8 h-8 ${
                    isDark ? "text-blue-300" : "text-blue-600"
                  }`} />
                </div>
                <h3 className={`text-xl font-bold mb-4 transition-colors duration-300 ${
                  isDark ? "text-white" : "text-gray-800"
                }`}>
                  {section.title}
                </h3>
                <ul className={`space-y-2 transition-colors duration-300 ${
                  isDark ? "text-gray-300" : "text-gray-600"
                }`}>
                  {section.content.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-3">
                      <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                        isDark ? "bg-blue-400" : "bg-blue-600"
                      }`}></div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Additional Terms */}
        <motion.section 
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-16"
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
        >
          <div className={`backdrop-blur-sm border rounded-2xl p-8 shadow-2xl transition-colors duration-300 ${
            isDark
              ? "bg-gray-800/50 border-gray-600/50"
              : "bg-white/50 border-gray-200/50"
          }`}>
            <h2 className={`text-2xl font-bold mb-6 transition-colors duration-300 ${
              isDark ? "text-white" : "text-gray-800"
            }`}>
              Additional Terms and Conditions
            </h2>
            
            <div className="space-y-6">
              <div>
                <h3 className={`text-lg font-semibold mb-3 transition-colors duration-300 ${
                  isDark ? "text-white" : "text-gray-800"
                }`}>
                  Limitation of Liability
                </h3>
                <p className={`transition-colors duration-300 ${
                  isDark ? "text-gray-300" : "text-gray-600"
                }`}>
                  In no event shall Sniff be liable for any indirect, incidental, special, consequential, 
                  or punitive damages, including without limitation, loss of profits, data, use, goodwill, 
                  or other intangible losses, resulting from your use of our services.
                </p>
              </div>

              <div>
                <h3 className={`text-lg font-semibold mb-3 transition-colors duration-300 ${
                  isDark ? "text-white" : "text-gray-800"
                }`}>
                  Indemnification
                </h3>
                <p className={`transition-colors duration-300 ${
                  isDark ? "text-gray-300" : "text-gray-600"
                }`}>
                  You agree to defend, indemnify, and hold harmless Sniff and its officers, directors, 
                  employees, and agents from and against any claims, damages, obligations, losses, 
                  liabilities, costs, or debt arising from your use of our services.
                </p>
              </div>

              <div>
                <h3 className={`text-lg font-semibold mb-3 transition-colors duration-300 ${
                  isDark ? "text-white" : "text-gray-800"
                }`}>
                  Governing Law
                </h3>
                <p className={`transition-colors duration-300 ${
                  isDark ? "text-gray-300" : "text-gray-600"
                }`}>
                  These Terms shall be governed by and construed in accordance with the laws of the 
                  jurisdiction in which Sniff operates, without regard to its conflict of law provisions.
                </p>
              </div>

              <div>
                <h3 className={`text-lg font-semibold mb-3 transition-colors duration-300 ${
                  isDark ? "text-white" : "text-gray-800"
                }`}>
                  Severability
                </h3>
                <p className={`transition-colors duration-300 ${
                  isDark ? "text-gray-300" : "text-gray-600"
                }`}>
                  If any provision of these Terms is held to be invalid or unenforceable, such provision 
                  shall be struck and the remaining provisions shall be enforced to the fullest extent 
                  possible under law.
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Changes and Contact */}
        <motion.section 
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-16"
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
        >
          <div className={`backdrop-blur-sm border rounded-2xl p-8 shadow-2xl transition-colors duration-300 ${
            isDark
              ? "bg-gradient-to-r from-blue-900/50 to-purple-900/50 border-blue-600/50"
              : "bg-gradient-to-r from-blue-50/70 to-purple-50/70 border-blue-200"
          }`}>
            <h2 className={`text-2xl font-bold mb-6 transition-colors duration-300 ${
              isDark ? "text-white" : "text-gray-800"
            }`}>
              Changes to Terms and Contact Information
            </h2>
            
            <div className="space-y-6">
              <div>
                <h3 className={`text-lg font-semibold mb-3 transition-colors duration-300 ${
                  isDark ? "text-white" : "text-gray-800"
                }`}>
                  Modifications to Terms
                </h3>
                <p className={`transition-colors duration-300 ${
                  isDark ? "text-gray-300" : "text-gray-600"
                }`}>
                  We reserve the right to modify these Terms at any time. We will notify users of any 
                  material changes by posting the new Terms on our website and updating the "Last updated" 
                  date. Your continued use of our services after such modifications constitutes acceptance 
                  of the updated Terms.
                </p>
              </div>

              <div>
                <h3 className={`text-lg font-semibold mb-3 transition-colors duration-300 ${
                  isDark ? "text-white" : "text-gray-800"
                }`}>
                  Contact Information
                </h3>
                <p className={`mb-4 transition-colors duration-300 ${
                  isDark ? "text-gray-300" : "text-gray-600"
                }`}>
                  If you have any questions about these Terms of Service, please contact us:
                </p>
                <div className="space-y-2">
                  <p className={`transition-colors duration-300 ${
                    isDark ? "text-gray-300" : "text-gray-600"
                  }`}>
                    <strong>Email:</strong> legal@sniff.com
                  </p>
                  <p className={`transition-colors duration-300 ${
                    isDark ? "text-gray-300" : "text-gray-600"
                  }`}>
                    <strong>Support:</strong> <a href="/support" className="text-blue-400 hover:text-blue-300 underline">Contact Support</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Final CTA */}
        <motion.section 
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
        >
          <div className={`backdrop-blur-sm border rounded-2xl p-8 shadow-2xl transition-colors duration-300 ${
            isDark
              ? "bg-gray-800/50 border-gray-600/50"
              : "bg-white/50 border-gray-200/50"
          }`}>
            <h2 className={`text-3xl font-bold mb-4 transition-colors duration-300 ${
              isDark ? "text-white" : "text-gray-800"
            }`}>
              Ready to Get Started?
            </h2>
            <p className={`text-lg mb-6 transition-colors duration-300 ${
              isDark ? "text-gray-300" : "text-gray-600"
            }`}>
              By using our services, you agree to these terms. If you have any questions, 
              our support team is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/home"
                className={`inline-flex items-center justify-center px-8 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  isDark
                    ? "bg-blue-500 hover:bg-blue-600 text-white"
                    : "bg-blue-600 hover:bg-blue-700 text-white"
                }`}
              >
                Start Using Sniff
              </a>
              <a
                href="/support"
                className={`inline-flex items-center justify-center px-8 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  isDark
                    ? "bg-gray-700 hover:bg-gray-600 text-gray-200"
                    : "bg-gray-200 hover:bg-gray-300 text-gray-700"
                }`}
              >
                <Mail className="w-5 h-5 mr-2" />
                Get Support
              </a>
            </div>
          </div>
        </motion.section>
      </div>
      
      <Footer />
    </div>
  );
};

export default TermsOfService_Page;
