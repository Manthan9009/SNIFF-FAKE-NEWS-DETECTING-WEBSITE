import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Shield, Users, Target, Zap, CheckCircle, Globe, Award, Heart } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useTheme } from "../context/ThemeProvider";

const AboutUs_Page = () => {
  const { isDark } = useTheme();

  // Set document title
  useEffect(() => {
    document.title = "Sniff | About Us";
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

  const stats = [
    { icon: Shield, value: "99.5%", label: "Accuracy Rate", description: "AI-powered detection" },
    { icon: Users, value: "10K+", label: "Active Users", description: "Trusted worldwide" },
    { icon: Target, value: "1M+", label: "Articles Analyzed", description: "Real-time processing" },
    { icon: Zap, value: "<2s", label: "Response Time", description: "Lightning fast results" },
  ];

  const values = [
    {
      icon: Shield,
      title: "Trust & Reliability",
      description: "We believe in providing accurate, trustworthy information to help users make informed decisions."
    },
    {
      icon: Globe,
      title: "Global Impact",
      description: "Our mission is to combat misinformation worldwide and promote media literacy."
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We continuously improve our AI models and user experience to deliver the best service."
    },
    {
      icon: Heart,
      title: "User-Centric",
      description: "Every feature is designed with our users' needs and safety in mind."
    }
  ];

  const team = [
    {
      name: "AI Research Team",
      role: "Machine Learning & NLP",
      description: "Developing cutting-edge AI models for fake news detection"
    },
    {
      name: "Development Team",
      role: "Full-Stack Development",
      description: "Building robust, scalable, and user-friendly applications"
    },
    {
      name: "Data Science Team",
      role: "Data Analysis & Validation",
      description: "Ensuring data quality and model accuracy"
    },
    {
      name: "UX/UI Team",
      role: "User Experience Design",
      description: "Creating intuitive and engaging user interfaces"
    }
  ];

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
              About Sniff
            </h1>
            <p className={`text-xl md:text-2xl mb-8 max-w-4xl mx-auto transition-colors duration-300 ${
              isDark ? "text-gray-300" : "text-gray-600"
            }`}>
              We're on a mission to combat fake news and misinformation through cutting-edge AI technology, 
              empowering users worldwide to make informed decisions.
            </p>
            <div className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-colors duration-300 ${
              isDark
                ? "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                : "bg-blue-100/70 text-blue-700 border border-blue-200"
            }`}>
              <CheckCircle className="w-5 h-5" />
              <span>Trusted by thousands of users worldwide</span>
            </div>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.section 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className={`text-center p-6 rounded-2xl backdrop-blur-sm border shadow-2xl transition-colors duration-300 ${
                  isDark
                    ? "bg-gray-800/50 border-gray-600/50"
                    : "bg-white/50 border-gray-200/50"
                }`}
                variants={fadeInUp}
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 transition-colors duration-300 ${
                  isDark ? "bg-blue-500/20" : "bg-blue-100/70"
                }`}>
                  <stat.icon className={`w-8 h-8 ${
                    isDark ? "text-blue-300" : "text-blue-600"
                  }`} />
                </div>
                <div className={`text-3xl font-bold mb-2 transition-colors duration-300 ${
                  isDark ? "text-white" : "text-gray-800"
                }`}>
                  {stat.value}
                </div>
                <div className={`text-lg font-semibold mb-2 transition-colors duration-300 ${
                  isDark ? "text-gray-200" : "text-gray-700"
                }`}>
                  {stat.label}
                </div>
                <div className={`text-sm transition-colors duration-300 ${
                  isDark ? "text-gray-400" : "text-gray-500"
                }`}>
                  {stat.description}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Mission Section */}
        <motion.section 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16"
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
        >
          <div className={`backdrop-blur-sm border rounded-2xl p-8 shadow-2xl transition-colors duration-300 ${
            isDark
              ? "bg-gray-800/50 border-gray-600/50"
              : "bg-white/50 border-gray-200/50"
          }`}>
            <div className="text-center mb-8">
              <h2 className={`text-3xl md:text-4xl font-bold mb-4 transition-colors duration-300 ${
                isDark ? "text-white" : "text-gray-800"
              }`}>
                Our Mission
              </h2>
              <p className={`text-lg max-w-3xl mx-auto transition-colors duration-300 ${
                isDark ? "text-gray-300" : "text-gray-600"
              }`}>
                In today's digital age, misinformation spreads faster than ever. We believe that access to 
                accurate information is a fundamental right. Our mission is to provide users with reliable 
                tools to distinguish fact from fiction, promoting media literacy and informed decision-making.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className={`text-xl font-bold mb-4 transition-colors duration-300 ${
                  isDark ? "text-white" : "text-gray-800"
                }`}>
                  What We Do
                </h3>
                <ul className={`space-y-3 transition-colors duration-300 ${
                  isDark ? "text-gray-300" : "text-gray-600"
                }`}>
                  <li className="flex items-start gap-3">
                    <CheckCircle className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                      isDark ? "text-green-400" : "text-green-600"
                    }`} />
                    <span>Develop advanced AI models for fake news detection</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                      isDark ? "text-green-400" : "text-green-600"
                    }`} />
                    <span>Provide real-time news analysis and verification</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                      isDark ? "text-green-400" : "text-green-600"
                    }`} />
                    <span>Educate users about media literacy and critical thinking</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                      isDark ? "text-green-400" : "text-green-600"
                    }`} />
                    <span>Build a community of informed digital citizens</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className={`text-xl font-bold mb-4 transition-colors duration-300 ${
                  isDark ? "text-white" : "text-gray-800"
                }`}>
                  Our Vision
                </h3>
                <p className={`mb-4 transition-colors duration-300 ${
                  isDark ? "text-gray-300" : "text-gray-600"
                }`}>
                  We envision a world where everyone has access to reliable information and the skills to 
                  critically evaluate the content they consume. Through technology and education, we're 
                  building a more informed and resilient society.
                </p>
                <p className={`transition-colors duration-300 ${
                  isDark ? "text-gray-300" : "text-gray-600"
                }`}>
                  Join us in this mission to create a more trustworthy digital landscape for future generations.
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Values Section */}
        <motion.section 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.h2 
            className={`text-3xl md:text-4xl font-bold text-center mb-12 transition-colors duration-300 ${
              isDark ? "text-white" : "text-gray-800"
            }`}
            variants={fadeInUp}
          >
            Our Core Values
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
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
                  <value.icon className={`w-8 h-8 ${
                    isDark ? "text-blue-300" : "text-blue-600"
                  }`} />
                </div>
                <h3 className={`text-xl font-bold mb-3 transition-colors duration-300 ${
                  isDark ? "text-white" : "text-gray-800"
                }`}>
                  {value.title}
                </h3>
                <p className={`transition-colors duration-300 ${
                  isDark ? "text-gray-300" : "text-gray-600"
                }`}>
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Team Section */}
        <motion.section 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.h2 
            className={`text-3xl md:text-4xl font-bold text-center mb-12 transition-colors duration-300 ${
              isDark ? "text-white" : "text-gray-800"
            }`}
            variants={fadeInUp}
          >
            Our Team
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                className={`p-6 rounded-2xl backdrop-blur-sm border shadow-2xl transition-colors duration-300 ${
                  isDark
                    ? "bg-gray-800/50 border-gray-600/50"
                    : "bg-white/50 border-gray-200/50"
                }`}
                variants={fadeInUp}
              >
                <h3 className={`text-xl font-bold mb-2 transition-colors duration-300 ${
                  isDark ? "text-white" : "text-gray-800"
                }`}>
                  {member.name}
                </h3>
                <div className={`text-sm font-medium mb-3 px-3 py-1 rounded-full inline-block transition-colors duration-300 ${
                  isDark
                    ? "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                    : "bg-blue-100/70 text-blue-700 border border-blue-200"
                }`}>
                  {member.role}
                </div>
                <p className={`transition-colors duration-300 ${
                  isDark ? "text-gray-300" : "text-gray-600"
                }`}>
                  {member.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Contact CTA */}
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
              Get in Touch
            </h2>
            <p className={`text-lg mb-6 transition-colors duration-300 ${
              isDark ? "text-gray-300" : "text-gray-600"
            }`}>
              Have questions, suggestions, or want to collaborate? We'd love to hear from you!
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
                href="mailto:contact@sniff.com"
                className={`inline-flex items-center justify-center px-8 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  isDark
                    ? "bg-gray-700 hover:bg-gray-600 text-gray-200"
                    : "bg-gray-200 hover:bg-gray-300 text-gray-700"
                }`}
              >
                Email Us
              </a>
            </div>
          </div>
        </motion.section>
      </div>
      
      <Footer />
    </div>
  );
};

export default AboutUs_Page;
