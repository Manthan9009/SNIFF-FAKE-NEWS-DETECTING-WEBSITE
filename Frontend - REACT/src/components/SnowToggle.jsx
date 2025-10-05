import React from 'react';
import { Snowflake } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeProvider';

const SnowToggle = ({ className = '' }) => {
  const { snowEnabled, toggleSnow, isDark } = useTheme();

  return (
    <motion.button
      onClick={toggleSnow}
      className={`p-2 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
        isDark
          ? snowEnabled
            ? 'text-blue-300 hover:text-blue-200 hover:bg-gray-700/50 focus:ring-blue-500'
            : 'text-gray-400 hover:text-gray-300 hover:bg-gray-700/50 focus:ring-gray-500'
          : snowEnabled
            ? 'text-blue-600 hover:text-blue-700 hover:bg-blue-100/50 focus:ring-blue-500'
            : 'text-gray-500 hover:text-gray-600 hover:bg-gray-200/50 focus:ring-gray-500'
      } ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      title={`${snowEnabled ? 'Disable' : 'Enable'} snow effect`}
    >
      <motion.div
        initial={false}
        animate={{ 
          rotate: snowEnabled ? 360 : 0,
          scale: snowEnabled ? 1.1 : 1
        }}
        transition={{ duration: 0.3 }}
      >
        <Snowflake className="w-5 h-5" />
      </motion.div>
    </motion.button>
  );
};

export default SnowToggle;
