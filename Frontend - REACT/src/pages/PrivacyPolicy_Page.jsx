import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Shield, Lock, Eye, Database, Users, Globe, Calendar, Mail } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useTheme } from "../context/ThemeProvider";

const PrivacyPolicy_Page = () => {
  const { isDark } = useTheme();

  // Set document title
  useEffect(() => {
    document.title = "Sniff | Privacy Policy";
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
      icon: Shield,
      title: "Information We Collect",
      content: [
        "Personal information (name, email, username) when you create an account",
        "News articles and content you submit for analysis",
        "Usage data and interaction patterns with our services",
        "Technical information about your device and browser",
        "Cookies and similar tracking technologies"
      ]
    },
    {
      icon: Lock,
      title: "How We Use Your Information",
      content: [
        "Provide and improve our fake news detection services",
        "Personalize your experience and content recommendations",
        "Communicate with you about our services and updates",
        "Ensure security and prevent fraud",
        "Comply with legal obligations and enforce our terms"
      ]
    },
    {
      icon: Database,
      title: "Data Storage and Security",
      content: [
        "We use industry-standard encryption to protect your data",
        "Data is stored on secure servers with access controls",
        "Regular security audits and vulnerability assessments",
        "Limited access to personal information by authorized personnel only",
        "Data retention policies ensure we don't keep information longer than necessary"
      ]
    },
    {
      icon: Users,
      title: "Information Sharing",
      content: [
        "We do not sell, trade, or rent your personal information",
        "Information may be shared with trusted service providers",
        "Data may be disclosed if required by law or to protect rights",
        "Aggregated, anonymized data may be used for research purposes",
        "Your consent is required for any other sharing of personal information"
      ]
    },
    {
      icon: Globe,
      title: "International Data Transfers",
      content: [
        "Your data may be processed in countries other than your own",
        "We ensure adequate protection measures are in place",
        "Compliance with applicable data protection laws",
        "Standard contractual clauses for EU data transfers",
        "Regular assessment of data transfer risks and protections"
      ]
    },
    {
      icon: Eye,
      title: "Your Rights and Choices",
      content: [
        "Access, correct, or delete your personal information",
        "Opt-out of marketing communications",
        "Control cookie preferences and tracking",
        "Request data portability",
        "Lodge complaints with supervisory authorities"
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
              Privacy Policy
            </h1>
            <p className={`text-xl md:text-2xl mb-8 max-w-4xl mx-auto transition-colors duration-300 ${
              isDark ? "text-gray-300" : "text-gray-600"
            }`}>
              We are committed to protecting your privacy and ensuring the security of your personal information. 
              This policy explains how we collect, use, and safeguard your data.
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
              Our Commitment to Privacy
            </h2>
            <p className={`mb-4 transition-colors duration-300 ${
              isDark ? "text-gray-300" : "text-gray-600"
            }`}>
              At Sniff, we understand the importance of privacy and are committed to protecting your personal 
              information. This Privacy Policy explains how we collect, use, disclose, and safeguard your 
              information when you use our fake news detection services.
            </p>
            <p className={`transition-colors duration-300 ${
              isDark ? "text-gray-300" : "text-gray-600"
            }`}>
              By using our services, you agree to the collection and use of information in accordance with 
              this policy. If you have any questions about this Privacy Policy, please contact us.
            </p>
          </div>
        </motion.section>

        {/* Policy Sections */}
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

        {/* Additional Information */}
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
              Additional Information
            </h2>
            
            <div className="space-y-6">
              <div>
                <h3 className={`text-lg font-semibold mb-3 transition-colors duration-300 ${
                  isDark ? "text-white" : "text-gray-800"
                }`}>
                  Children's Privacy
                </h3>
                <p className={`transition-colors duration-300 ${
                  isDark ? "text-gray-300" : "text-gray-600"
                }`}>
                  Our services are not intended for children under 13 years of age. We do not knowingly 
                  collect personal information from children under 13. If you are a parent or guardian and 
                  believe your child has provided us with personal information, please contact us.
                </p>
              </div>

              <div>
                <h3 className={`text-lg font-semibold mb-3 transition-colors duration-300 ${
                  isDark ? "text-white" : "text-gray-800"
                }`}>
                  Changes to This Policy
                </h3>
                <p className={`transition-colors duration-300 ${
                  isDark ? "text-gray-300" : "text-gray-600"
                }`}>
                  We may update this Privacy Policy from time to time. We will notify you of any changes by 
                  posting the new Privacy Policy on this page and updating the "Last updated" date. We 
                  encourage you to review this Privacy Policy periodically.
                </p>
              </div>

              <div>
                <h3 className={`text-lg font-semibold mb-3 transition-colors duration-300 ${
                  isDark ? "text-white" : "text-gray-800"
                }`}>
                  Third-Party Services
                </h3>
                <p className={`transition-colors duration-300 ${
                  isDark ? "text-gray-300" : "text-gray-600"
                }`}>
                  Our services may contain links to third-party websites or services. We are not responsible 
                  for the privacy practices of these third parties. We encourage you to read their privacy 
                  policies before providing any personal information.
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Contact Section */}
        <motion.section 
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
        >
          <div className={`backdrop-blur-sm border rounded-2xl p-8 shadow-2xl transition-colors duration-300 ${
            isDark
              ? "bg-gradient-to-r from-blue-900/50 to-purple-900/50 border-blue-600/50"
              : "bg-gradient-to-r from-blue-50/70 to-purple-50/70 border-blue-200"
          }`}>
            <h2 className={`text-3xl font-bold mb-4 transition-colors duration-300 ${
              isDark ? "text-white" : "text-gray-800"
            }`}>
              Questions About Privacy?
            </h2>
            <p className={`text-lg mb-6 transition-colors duration-300 ${
              isDark ? "text-gray-300" : "text-gray-600"
            }`}>
              If you have any questions about this Privacy Policy or our data practices, 
              please don't hesitate to contact us.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/support"
                className={`inline-flex items-center justify-center px-8 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  isDark
                    ? "bg-blue-500 hover:bg-blue-600 text-white"
                    : "bg-blue-600 hover:bg-blue-700 text-white"
                }`}
              >
                Contact Support
              </a>
              <a
                href="mailto:privacy@sniff.com"
                className={`inline-flex items-center justify-center px-8 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  isDark
                    ? "bg-gray-700 hover:bg-gray-600 text-gray-200"
                    : "bg-gray-200 hover:bg-gray-300 text-gray-700"
                }`}
              >
                <Mail className="w-5 h-5 mr-2" />
                Privacy Team
              </a>
            </div>
          </div>
        </motion.section>
      </div>
      
      <Footer />
    </div>
  );
};

export default PrivacyPolicy_Page;
